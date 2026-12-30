#!/usr/bin/env python3
"""QA harness for the Awadh Hospital Pharmacy public record (local only)."""
import asyncio, json, os, re, sys, time
from pathlib import Path
from urllib.parse import urljoin, urlparse
from playwright.async_api import async_playwright
import pymupdf

BASE = os.environ.get('QA_BASE', 'http://127.0.0.1:4173').rstrip('/')
AXE_PATH = Path(__file__).resolve().parent / 'node_modules/axe-core/axe.min.js'
AXE = AXE_PATH.read_text(encoding='utf-8')
HOST = urlparse(BASE).netloc
ORIGIN = urlparse(BASE).scheme + '://' + HOST
PAGES = ['/pharmacy/', '/hi/pharmacy/', '/poster/', '/hi/poster/', '/order/', '/hi/order/']
WIDTHS = [(1440, 900), (1280, 800), (1024, 768), (961, 800), (820, 1180), (768, 1024), (600, 900), (390, 844), (360, 780), (320, 680)]

RESULTS = []
def rec(ok, name, detail=''):
    RESULTS.append({'ok': bool(ok), 'name': name, 'detail': str(detail)[:600]})
    print(('PASS ' if ok else 'FAIL ') + name + ((' :: ' + str(detail)[:300]) if detail and not ok else ''))


async def settle(page):
    await page.wait_for_load_state('networkidle')
    await page.evaluate("async () => { await document.fonts.ready; }")
    await page.wait_for_timeout(350)


SCROLL_JS = """async () => {
  const step = Math.round(window.innerHeight * 0.85);
  for (let y = 0; y <= document.body.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 45)); }
  await new Promise(r => setTimeout(r, 120));
  window.scrollTo(0, 0);
  await new Promise(r => setTimeout(r, 160));
}"""


async def sweep(browser):
    print('\n== Layout / console / resource sweep ==')
    for path in PAGES:
        for (w, h) in WIDTHS:
            ctx = await browser.new_context(viewport={'width': w, 'height': h})
            page = await ctx.new_page()
            errs, failed, bad = [], [], []
            page.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
            page.on('pageerror', lambda e: errs.append('pageerror: ' + str(e)))
            page.on('requestfailed', lambda r: failed.append(r.url))
            page.on('response', lambda r: bad.append(f'{r.status} {r.url}') if r.status >= 400 else None)
            resp = await page.goto(BASE + path, wait_until='load')
            await settle(page)
            await page.evaluate(SCROLL_JS)
            await page.wait_for_timeout(200)
            data = await page.evaluate("""() => {
              const de = document.documentElement;
              const cw = de.clientWidth;
              const offenders = [];
              document.querySelectorAll('body *').forEach(el => {
                if (el.closest('.marquee, .sr-only, .skip-link, script, style, .transcript__table-scroll')) return;
                const cs = getComputedStyle(el);
                if (cs.display === 'none' || cs.visibility === 'hidden') return;
                const r = el.getBoundingClientRect();
                if (r.width && r.height && r.right > cw + 0.6) offenders.push(el.tagName + '.' + String(el.className.baseVal ?? el.className).slice(0, 40) + '@' + Math.round(r.right));
              });
              const imgs = [...document.images].map(i => ({src: i.getAttribute('src'), ok: i.complete && i.naturalWidth > 0, alt: i.getAttribute('alt')}));
              const ids = [...document.querySelectorAll('[id]')].map(e => e.id);
              const dupIds = ids.filter((id, i) => ids.indexOf(id) !== i);
              const internal = [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href'));
              const hashMissing = [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href').slice(1)).filter(id => id && !document.getElementById(id));
              const fonts = {inter: document.fonts.check('18px "Inter Variable"'), mono: document.fonts.check('12px "JetBrains Mono"'), deva: document.fonts.check('18px "Noto Sans Devanagari"', 'हिंदी')};
              const identity = document.querySelector('.identity');
              const ir = identity ? identity.getBoundingClientRect() : null;
              const h1 = [...document.querySelectorAll('h1')];
              const header = document.querySelector('.site-header');
              return {
                sw: de.scrollWidth, cw, offenders: offenders.slice(0, 6),
                h1: h1.length, h1text: h1[0] ? h1[0].textContent.trim().slice(0, 60) : '',
                lang: de.lang, title: document.title,
                landmarks: {header: document.querySelectorAll('header.site-header').length, main: document.querySelectorAll('main').length, footer: document.querySelectorAll('footer.site-footer').length, nav: document.querySelectorAll('nav').length},
                skip: (() => { const s = document.querySelector('.skip-link'); return s ? s.getAttribute('href') : null; })(),
                imgs, dupIds, hashMissing,
                fonts,
                identity: ir ? {top: Math.round(ir.top + window.scrollY), bottom: Math.round(ir.bottom + window.scrollY)} : null,
                headerH: header ? Math.round(header.getBoundingClientRect().height) : null,
                bodyW: document.body.scrollWidth,
                cookies: document.cookie, ls: localStorage.length, ss: sessionStorage.length,
              };
            }""")
            tag = f'{path} @ {w}x{h}'
            ok = (resp.status == 200 and not errs and not failed and not bad and data['sw'] <= data['cw'] and not data['offenders']
                  and data['h1'] == 1 and data['landmarks']['main'] == 1 and data['landmarks']['header'] == 1 and data['landmarks']['footer'] == 1
                  and data['landmarks']['nav'] >= 1 and data['skip'] == '#main' and not data['dupIds'] and not data['hashMissing']
                  and all(i['ok'] and i['alt'] is not None for i in data['imgs']) and data['fonts']['inter'] and data['fonts']['mono'] and data['fonts']['deva']
                  and not data['cookies'] and data['ls'] == 0 and data['ss'] == 0)
            rec(ok, f'layout {tag}', json.dumps({k: data[k] for k in ['sw', 'cw', 'offenders', 'h1', 'landmarks', 'skip', 'dupIds', 'hashMissing', 'fonts', 'cookies', 'ls', 'ss']}) + f' errs={errs[:3]} failed={failed[:3]} bad={bad[:3]} imgs={[i for i in data["imgs"] if not (i["ok"] and i["alt"] is not None)][:3]}')
            if path in ('/pharmacy/', '/hi/pharmacy/'):
                lang = 'hi' if path.startswith('/hi/') else 'en-IN'
                in_fold = data['identity'] is not None and data['identity']['bottom'] <= h
                rec(data['lang'] == lang and in_fold, f'R2 first-viewport licence {path} @ {w}x{h}', f"lang={data['lang']} identity={data['identity']} vh={h}")
            await ctx.close()


async def overflow_redirects(browser):
    print('\n== Redirects ==')
    for path, target in [('/', '/pharmacy/'), ('/hi/', '/hi/pharmacy/')]:
        ctx = await browser.new_context(viewport={'width': 390, 'height': 844})
        page = await ctx.new_page()
        await page.goto(BASE + path, wait_until='load')
        await page.wait_for_timeout(900)
        url = page.url
        rec(url == BASE + target, f'redirect {path} -> {target}', url)
        rec(await page.locator('h1').count() == 1, f'redirect target has one h1 {path}')
        await ctx.close()


async def content_checks(browser):
    print('\n== Content requirements (EN + HI) ==')
    for path in ['/pharmacy/', '/hi/pharmacy/']:
        hi = path.startswith('/hi/')
        ctx = await browser.new_context(viewport={'width': 1440, 'height': 900})
        page = await ctx.new_page()
        await page.goto(BASE + path, wait_until='load')
        await settle(page)
        text = await page.locator('body').inner_text()
        html = await page.content()
        title = await page.title()
        # R2
        for needle in ['Awadh Hospital Pharmacy', 'Smt. Meera Srivastava', 'LKO/20/2026/01847', 'LKO/21/2026/01848', 'LKO/20F/2026/01849', 'Shop No. G-04, Ground Floor, Awadh Multispeciality Hospital, Sector 14, Gomti Nagar, Lucknow, Uttar Pradesh 226010']:
            rec(needle in text, f'{path} R2 identity contains {needle[:34]}')
        # R3
        for needle in ['Dr. Ananya Tripathi', 'UP/SPC/2014/04821', 'Rohan Srivastava', 'UP/SPC/2018/11276']:
            rec(needle in text, f'{path} R3 pharmacist {needle}')
        for alt in await page.locator('.pharm-card__photo').evaluate_all('els => els.map(e => e.alt)'):
            rec(len(alt) > 20, f'{path} R3 photo alt meaningful', alt)
        rec(await page.locator('.pharm-card__photo').count() == 2, f'{path} R3 two photos')
        # R4/R5
        rows = page.locator('[data-stock-table] tbody tr')
        rec(await rows.count() == 28, f'{path} R4 28 stock rows', await rows.count())
        for st, n in [('in', 20), ('low', 6), ('out', 2)]:
            rec(await page.locator(f'[data-stock-table] tbody tr[data-status="{st}"]').count() == n, f'{path} R4 status {st} count {n}')
        for st in await page.locator('.status').all_inner_texts():
            rec(st.strip() != '', f'{path} R4 text status', st)
        for needle in (['Last updated', 'Next refresh', 'Monday, 28 December 2026', 'Monday, 4 January 2027', 'indicative — please call to confirm', 'Refreshed every Monday'] if not hi else ['अंतिम बार अपडेट', 'अगला अपडेट', 'सोमवार, 28 दिसंबर 2026', 'सोमवार, 4 जनवरी 2027', 'यह जानकारी सांकेतिक है — पुष्टि के लिए कृपया फोन करें']):
            rec(needle.lower() in text.lower(), f'{path} R4/R5 phrase {needle[:36]}')
        rec(await page.locator('[data-stock-table] caption').count() == 1, f'{path} stock table caption')
        rec(await page.locator('[data-stock-table] thead th[scope="col"]').count() == 3, f'{path} stock th scope=col')
        # R6
        headers = await page.locator('[data-price-table] thead th').all_text_contents()
        expected_en = ['Manufacturer name', 'Brand name', 'Generic drug name', 'PTR: Price to Retail (Hospital)', 'PTC: Price to Consumer']
        expected = expected_en if not hi else ['निर्माता का नाम', 'ब्रांड का नाम', 'जेनेरिक दवा का नाम', 'PTR: खुदरा विक्रेता मूल्य (अस्पताल)', 'PTC: उपभोक्ता मूल्य']
        rec(headers == expected, f'{path} R6 exact price headers', headers)
        rec(await page.locator('[data-price-table] tbody tr').count() == 20, f'{path} R6 20 price rows')
        rec(await page.locator('[data-price-table] thead th[scope="col"]').count() == 5, f'{path} R6 price th scope=col')
        rec(await page.locator('[data-price-table] caption').count() == 1, f'{path} R6 price caption')
        prices = await page.locator('[data-price-table] .price-value').all_inner_texts()
        bad_prices = [p for p in prices if not re.fullmatch(r'₹[\d,]+\.\d{2}', p.strip())]
        rec(len(prices) == 40 and not bad_prices and '₹22.40' in prices and '₹26.00' in prices, f'{path} R6 price format ₹x.xx', f'{bad_prices[:5]} sample={prices[:4]}')
        if not hi:
            for needle in ['PTR: Price to Retail (Hospital)', 'PTC: Price to Consumer', 'Manufacturer name', 'Brand name', 'Generic drug name', 'rate at which the hospital pharmacy purchases', 'price fixed by the hospital pharmacy for sale', '28 December 2026']:
                rec(needle.lower() in text.lower(), f'{path} R6 definition/date {needle[:34]}')
        # labels are real DOM, not ::before at mobile
        labels = await page.locator('[data-price-table] tbody .cell-label').count()
        rec(labels == 100, f'{path} price DOM labels 100', labels)
        # R7 promo
        for needle in (['Download A4 poster (PDF)', 'Open print view'] if not hi else ['A4 पोस्टर डाउनलोड करें (PDF)', 'प्रिंट व्यू खोलें']):
            rec(needle in text, f'{path} R7 promo action {needle}')
        rec(await page.locator('.promo__preview img').first.get_attribute('src') is not None, f'{path} R7 preview img')
        # R8
        rec('+91 90000 00000' in text and await page.locator('a[href="tel:+919000000000"]').count() >= 4, f'{path} R8 phone text + tel link')
        hours_expected = 'Monday–Saturday · 9:00 am – 6:00 pm' if not hi else 'सोमवार–शनिवार · सुबह 9:00 – शाम 6:00'
        rec(hours_expected in text, f'{path} R8 hours', hours_expected)
        # R9
        if hi:
            rec('प्रदर्शन रिकॉर्ड' in text and 'नमूना डेटा' in text, f'{path} R9 demo label (Hindi)')
            rec('काल्पनिक' in text and 'नमूना डेटा' in text, f'{path} R9 fictional/sample disclosure (Hindi)')
        else:
            rec('DEMONSTRATION RECORD' in text.upper() and 'DEMO RECORD' in text.upper(), f'{path} R9 demo label')
            rec(('fictional' in text.lower() and 'sample data' in text.lower()), f'{path} R9 fictional/sample disclosure')
        # meta
        canon = await page.locator('link[rel=canonical]').get_attribute('href')
        exp_canon = f'https://subham460.github.io/design-8/{"hi/" if hi else ""}pharmacy/'
        rec(canon == exp_canon, f'{path} canonical', canon)
        hl = await page.locator('link[rel=alternate][hreflang]').evaluate_all('els => els.map(e => e.hreflang + "=" + e.href)')
        rec(set(hl) == {'en-IN=https://subham460.github.io/design-8/pharmacy/', 'hi=https://subham460.github.io/design-8/hi/pharmacy/', 'x-default=https://subham460.github.io/design-8/pharmacy/'}, f'{path} hreflang', hl)
        desc = await page.locator('meta[name=description]').get_attribute('content')
        rec(len(desc) > 60 and (bool(re.search('[\u0900-\u097F]', title)) == hi) and (bool(re.search('[\u0900-\u097F]', desc)) == hi), f'{path} localized title/description', f'title={title} desc={desc[:50]}')
        if hi:
            for needle in ['यह जानकारी सांकेतिक है — पुष्टि के लिए कृपया फोन करें', 'लाइसेंस', 'फार्मासिस्ट', 'स्टॉक', 'अस्पताल मूल्य सूची', 'सुधार और पुष्टि', 'Awadh Hospital Pharmacy', 'Smt. Meera Srivastava', 'Dr. Ananya Tripathi', 'UP/SPC/2014/04821']:
                rec(needle in text, f'{path} R10 Hindi copy + untranslated identifier {needle[:30]}')
            rec('+91 90000 00000' in text, f'{path} phone untranslated')
        await ctx.close()


async def functional(browser):
    print('\n== Interactive behaviour ==')
    for path in ['/pharmacy/', '/hi/pharmacy/']:
        hi = path.startswith('/hi/')
        ctx = await browser.new_context(viewport={'width': 1280, 'height': 900})
        page = await ctx.new_page()
        errs = []
        page.on('pageerror', lambda e: errs.append(str(e)))
        page.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        await page.goto(BASE + path, wait_until='load')
        await settle(page)
        count = page.locator('[data-stock-count]')
        initial = (await count.inner_text()).strip()
        rows = page.locator('[data-stock-table] tbody tr')
        vis = lambda: rows.evaluate_all('els => els.filter(e => !e.hidden).length')
        rec(await vis() == 28 and '28' in initial, f'{path} stock initial 28', f'{initial} vis={await vis()}')
        # filters
        await page.locator('[data-stock-filter="low"]').click()
        rec(await vis() == 6 and await page.locator('[data-stock-filter="low"]').get_attribute('aria-pressed') == 'true', f'{path} filter low -> 6')
        await page.locator('[data-stock-filter="out"]').click()
        rec(await vis() == 2, f'{path} filter out -> 2')
        await page.locator('[data-stock-filter="in"]').click()
        rec(await vis() == 20, f'{path} filter in -> 20')
        await page.locator('[data-stock-filter="all"]').click()
        rec(await vis() == 28, f'{path} filter all -> 28')
        # search
        s = page.locator('[data-stock-search]')
        await s.fill('paracetamol')
        n = await vis()
        rec(n >= 2 and n < 28, f'{path} stock search paracetamol narrows', n)
        await page.locator('[data-stock-filter="low"]').click()
        await s.fill('zzzznotfound')
        rec(await vis() == 0 and await page.locator('[data-stock-empty]').is_visible(), f'{path} stock empty state visible')
        empty_count = (await count.inner_text()).strip()
        rec('0' in empty_count, f'{path} stock count shows 0', empty_count)
        await page.locator('[data-stock-empty] [data-stock-reset]').click()
        rec(await vis() == 28 and (await s.input_value()) == '' and not await page.locator('[data-stock-empty]').is_visible(), f'{path} stock reset restores all')
        # cross-language search: Hindi record searched with English medicine name
        if hi:
            await s.fill('Paracetamol')
            rec(await vis() >= 2, f'{path} search works in Latin script', await vis())
            await s.fill('')
        # price search
        ps = page.locator('[data-price-search]')
        prows = page.locator('[data-price-table] tbody tr')
        pvis = lambda: prows.evaluate_all('els => els.filter(e => !e.hidden).length')
        await ps.fill('Awadh')
        pn = await pvis()
        rec(2 <= pn < 20, f'{path} price search narrows', pn)
        await ps.fill('zzzznotfound')
        rec(await pvis() == 0 and await page.locator('[data-price-empty]').is_visible(), f'{path} price empty state visible')
        rec('0' in (await page.locator('[data-price-count]').inner_text()), f'{path} price count shows 0')
        await page.locator('[data-price-empty] [data-price-reset]').click()
        rec(await pvis() == 20 and (await ps.input_value()) == '' and not await page.locator('[data-price-empty]').is_visible(), f'{path} price reset restores 20')
        # live region roles
        rec(await count.get_attribute('role') == 'status' and await page.locator('[data-price-count]').get_attribute('role') == 'status', f'{path} counts are role=status')
        rec(not errs, f'{path} no JS errors during interaction', errs[:3])
        await ctx.close()

    # Mobile menu
    for path in ['/pharmacy/', '/hi/poster/']:
        ctx = await browser.new_context(viewport={'width': 390, 'height': 844})
        page = await ctx.new_page()
        await page.goto(BASE + path, wait_until='load')
        await settle(page)
        toggle = page.locator('[data-menu-toggle]')
        menu = page.locator('#site-menu')
        rec(await toggle.is_visible() and await menu.is_hidden() and await page.locator('.primary-nav').is_hidden(), f'mobile nav collapsed by default {path}')
        await toggle.click()
        rec(await toggle.get_attribute('aria-expanded') == 'true' and await menu.is_visible(), f'mobile menu opens {path}')
        rec(await menu.locator('a').first.is_visible(), 'mobile menu links visible')
        await page.keyboard.press('Escape')
        rec(await toggle.get_attribute('aria-expanded') == 'false' and await menu.is_hidden() and await page.evaluate('document.activeElement === document.querySelector("[data-menu-toggle]")'), f'mobile menu closes on Escape + focus returns {path}')
        await toggle.click()
        await menu.locator('a').first.click()
        await page.wait_for_timeout(500)
        rec('#' in page.url, f'mobile link click navigates to anchor {path}', page.url)
        # after same-page navigation, JS state resets on load; test toggling again then link collapse on a page without reload (hash click doesn't reload)
        await toggle.click()
        await menu.locator('a').nth(1).click()
        await page.wait_for_timeout(300)
        rec(await page.locator('#site-menu').is_hidden() and await toggle.get_attribute('aria-expanded') == 'false', f'mobile same-page link closes menu {path}')
        await ctx.close()

    # Desktop hides toggle
    ctx = await browser.new_context(viewport={'width': 1440, 'height': 900})
    page = await ctx.new_page()
    await page.goto(BASE + '/pharmacy/', wait_until='load')
    await settle(page)
    rec(await page.locator('.primary-nav').is_visible() and await page.locator('[data-menu-toggle]').is_hidden() and await page.locator('#site-menu').is_hidden(), 'desktop nav visible, toggle hidden')
    # skip link via keyboard
    await page.keyboard.press('Tab')
    await page.wait_for_timeout(350)
    focused = await page.evaluate('document.activeElement.className')
    rect = await page.locator('.skip-link').bounding_box()
    rec('skip-link' in focused and rect and rect['y'] >= 0, 'skip link first Tab and visible', f'{focused} {rect}')
    await page.keyboard.press('Enter')
    await page.wait_for_timeout(300)
    rec(await page.evaluate('location.hash') == '#main', 'skip link activates #main')
    # language switch preserves hash
    await page.goto(BASE + '/pharmacy/#price-list', wait_until='load')
    await settle(page)
    await page.locator('.lang-switch a[hreflang="hi"]').click()
    await page.wait_for_load_state('load')
    await settle(page)
    rec(page.url == BASE + '/hi/pharmacy/#price-list' and await page.evaluate('document.documentElement.lang') == 'hi', 'language switch keeps page + anchor (EN→HI)', page.url)
    await page.locator('.lang-switch a[hreflang="en-IN"]').click()
    await page.wait_for_load_state('load')
    await settle(page)
    rec(page.url == BASE + '/pharmacy/#price-list' and await page.evaluate('document.documentElement.lang') == 'en-IN', 'language switch keeps page + anchor (HI→EN)', page.url)
    await ctx.close()


async def axe_checks(browser):
    print('\n== axe-core (WCAG 2 A/AA + best practice) ==')
    for path in PAGES:
        for (w, h) in [(1440, 900), (390, 844)]:
            ctx = await browser.new_context(viewport={'width': w, 'height': h})
            await ctx.add_init_script(path=str(AXE_PATH))
            page = await ctx.new_page()
            await page.goto(BASE + path, wait_until='load')
            await settle(page)
            await page.evaluate("async () => { if (document.querySelector('.site-header')) document.querySelector('.site-header').classList.remove('is-stuck'); }")
            res = await page.evaluate("""async () => {
              const r = await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } });
              return r.violations.map(v => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0, 4).map(n => n.target.join(' ') + ' :: ' + (n.failureSummary || '').replace(/\\n/g, ' | ').slice(0, 220)) }));
            }""")
            rec(not res, f'axe {path} @ {w}', json.dumps(res, ensure_ascii=False)[:1500])
            await ctx.close()


async def motion_and_print(browser):
    print('\n== Reduced motion, print, PDF ==')
    ctx = await browser.new_context(viewport={'width': 1280, 'height': 900}, reduced_motion='reduce')
    page = await ctx.new_page()
    await page.goto(BASE + '/pharmacy/', wait_until='load')
    await settle(page)
    anim = await page.evaluate("getComputedStyle(document.querySelector('.marquee__track')).animationName")
    sb = await page.evaluate("getComputedStyle(document.documentElement).scrollBehavior")
    tr = await page.evaluate("getComputedStyle(document.querySelector('.index-card')).transitionDuration")
    rec(anim == 'none' and sb == 'auto', 'reduced motion disables marquee + smooth scroll', f'{anim} {sb} {tr}')
    await ctx.close()

    for path, name in [('/order/', 'order-en'), ('/hi/order/', 'order-hi'), ('/poster/', 'poster-en'), ('/hi/poster/', 'poster-hi')]:
        ctx = await browser.new_context(viewport={'width': 1440, 'height': 900})
        page = await ctx.new_page()
        await page.goto(BASE + path, wait_until='load')
        await settle(page)
        await page.emulate_media(media='print')
        await page.wait_for_timeout(250)
        vis = await page.evaluate("""() => {
          const shown = s => { const e = document.querySelector(s); if (!e) return false; const cs = getComputedStyle(e); return cs.display !== 'none' && cs.visibility !== 'hidden' && e.getBoundingClientRect().height > 0; };
          return {header: shown('.site-header'), footer: shown('.site-footer'), toolbar: shown('.poster-toolbar'), printHead: shown('.order-print-head'), printFoot: shown('.order-print-foot'), sheet: shown('.poster-sheet'), transcript: shown('.transcript'), sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth};
        }""")
        if path.endswith('/order/') or 'order' in path:
            ok = not vis['header'] and not vis['footer'] and vis['printHead'] and vis['printFoot'] and vis['transcript']
        else:
            ok = not vis['header'] and not vis['footer'] and not vis['toolbar'] and vis['sheet']
        rec(ok, f'print media chrome for {path}', vis)
        out = f'/tmp/shots/print-{name}.pdf'
        await page.pdf(path=out, format='A4', print_background=True, prefer_css_page_size=True)
        doc = pymupdf.open(out)
        if 'poster' in name:
            rec(doc.page_count == 1 and abs(doc[0].rect.width - 595) < 3 and abs(doc[0].rect.height - 842) < 3, f'{name} print from live page = 1 A4 page', f'pages={doc.page_count} rect={doc[0].rect}')
        else:
            txt = '\n'.join(p.get_text() for p in doc)
            caveat = 'हस्ताक्षरित मूल' if name.endswith('-hi') else 'verify against the signed original'
            rec(1 <= doc.page_count <= 4 and 'Awadh Hospital Pharmacy' in txt and caveat in txt.lower(), f'{name} print transcript sane', f'pages={doc.page_count} chars={len(txt)}')
            # no site header/footer text leak
            last = doc[-1].get_text()
            rec('Public by design' not in txt and 'Skip to main content' not in txt, f'{name} print has no site chrome leak')
        await ctx.close()


async def language_switches(browser):
    print('\n== Language switch matrix ==')
    for en, hi in [('/poster/', '/hi/poster/'), ('/order/', '/hi/order/')]:
        ctx = await browser.new_context(viewport={'width': 1280, 'height': 900})
        page = await ctx.new_page()
        await page.goto(BASE + en, wait_until='load')
        await settle(page)
        await page.locator('.lang-switch a[hreflang="hi"]').click()
        await page.wait_for_load_state('load')
        await settle(page)
        rec(page.url == BASE + hi and await page.evaluate('document.documentElement.lang') == 'hi', f'lang switch {en} -> {hi}', page.url)
        await page.locator('.lang-switch a[hreflang="en-IN"]').click()
        await page.wait_for_load_state('load')
        await settle(page)
        rec(page.url == BASE + en and await page.evaluate('document.documentElement.lang') == 'en-IN', f'lang switch {hi} -> {en}', page.url)
        await ctx.close()


async def order_checks(browser):
    print('\n== Order transcript ==')
    for path in ['/order/', '/hi/order/']:
        hi = path.startswith('/hi/')
        ctx = await browser.new_context(viewport={'width': 1280, 'height': 900})
        page = await ctx.new_page()
        await page.goto(BASE + path, wait_until='load')
        await settle(page)
        article = page.locator('article.transcript')
        rec(await article.get_attribute('lang') == 'en', f'{path} transcript marked lang=en')
        txt = await article.inner_text()
        for needle in ['Office of the Commissioner, Food Safety and Drug Administration, Uttar Pradesh', 'F.S.D.A./A.K./2026-27/838', '01/10/2026', 'Paragraph 25 of the Drug Price Control Order (DPCO), 2013', 'hereby directed as follows']:
            rec(needle in txt, f'{path} transcript verbatim contains {needle[:44]}')
        heads = await page.locator('.transcript__table th').all_inner_texts()
        rec(len(heads) == 5, f'{path} transcript format table has 5 headers', heads)
        rec(await page.locator('.transcript__directions > li').count() == 4 and await page.locator('.transcript__sub-list > li').count() >= 2, f'{path} numbered directions + sub-list present')
        body = await page.locator('main').inner_text()
        if hi:
            rec('सुविधा के लिए प्रतिलिपि' in body and 'हस्ताक्षरित मूल दस्तावेज़' in body and 'आधिकारिक प्रकाशन नहीं' in body and 'संबद्ध नहीं' in body, f'{path} order page labelled convenience transcript + no affiliation (Hindi)')
        else:
            rec('convenience' in body.lower() and 'signed original prevails' in body and 'not an official' in body, f'{path} order page labelled convenience transcript + no affiliation')
        if hi:
            summary = page.locator('.order-summary')
            rec(await summary.count() == 1 and await summary.get_attribute('lang') == 'hi', f'{path} Hindi summary block marked lang=hi')
            st = await summary.inner_text()
            rec('अनौपचारिक' in st or 'आधिकारिक' in st, f'{path} Hindi summary labelled unofficial', st[:80])
        else:
            rec(await page.locator('.order-summary').count() == 0, f'{path} English page has no summary block')
        rec(await page.locator('.map-row').count() == 6, f'{path} order→site mapping rows')
        # all mapping links resolve
        map_missing = []
        for href in await page.locator('.map-row a').evaluate_all('els => els.map(e => e.getAttribute("href"))'):
            r = await page.request.get(urljoin(BASE + path, href.split('#')[0]))
            if r.status != 200:
                map_missing.append(href)
        rec(not map_missing, f'{path} mapping links resolve', map_missing)
        await ctx.close()


async def asset_audit(browser):
    print('\n== Internal link + asset audit ==')
    ctx = await browser.new_context(viewport={'width': 1280, 'height': 900})
    page = await ctx.new_page()
    seen, bad, external = set(), [], set()
    for path in PAGES + ['/']:
        await page.goto(BASE + path, wait_until='load')
        await settle(page)
        hrefs = await page.evaluate("() => [...document.querySelectorAll('a[href], link[href], script[src], img[src], source[srcset]')].map(e => e.href || e.src).filter(Boolean)")
        for href in hrefs:
            u = urlparse(href)
            if u.scheme in ('mailto', 'tel'):
                continue
            if u.netloc and u.netloc != HOST:
                if 'subham460.github.io' not in u.netloc:
                    external.add(href)
                continue
            clean = u.path + (('#' + u.fragment) if u.fragment else '')
            if clean in seen:
                continue
            seen.add(clean)
            r = await page.request.get(ORIGIN + u.path)
            if r.status != 200:
                bad.append(f'{r.status} {clean}')
                continue
            if u.fragment:
                await page.goto(ORIGIN + u.path, wait_until='load')
                exists = await page.evaluate('(id) => !!document.getElementById(id)', u.fragment)
                if not exists:
                    bad.append(f'missing-anchor {clean}')
    # external asset check: canonical/og links are expected; flag any third-party resource requests
    third_party = [e for e in external if not (e.startswith(f'https://{HOST}/') or e.startswith('https://wa.me/'))]
    rec(not bad, 'all internal links, assets and anchors return 200', bad[:8])
    rec(not third_party, 'no third-party assets (only canonical + WhatsApp contact link)', third_party[:8])
    print('   audited internal targets:', len(seen), '| external refs:', sorted(external))
    # request audit: all network requests same-origin
    reqs = []
    page.on('request', lambda r: reqs.append(r.url))
    await page.goto(BASE + '/pharmacy/', wait_until='load')
    await settle(page)
    off = [u for u in reqs if not u.startswith(BASE)]
    rec(not off, 'record makes no third-party requests', off[:5])
    # fonts are self-hosted and return 200
    for asset in ['assets/fonts/InterVariable.woff2', 'assets/fonts/JetBrainsMono-Variable.woff2', 'assets/fonts/NotoSansDevanagari-Variable.woff2', 'assets/img/qr-pharmacy.png', 'assets/img/qr-pharmacy.svg', 'assets/downloads/awadh-counter-poster-a4.pdf', 'assets/downloads/awadh-counter-poster-hi-a4.pdf', 'assets/img/poster-preview.webp', 'assets/img/poster-preview-hi.webp', 'robots.txt', 'sitemap.xml']:
        r = await page.request.get(BASE + '/' + asset)
        rec(r.status == 200, f'asset 200 {asset}', r.status)
    await ctx.close()


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        which = sys.argv[1:] or ['sweep', 'redirects', 'content', 'functional', 'axe', 'print', 'lang', 'order', 'assets']
        if 'sweep' in which: await sweep(browser)
        if 'redirects' in which: await overflow_redirects(browser)
        if 'content' in which: await content_checks(browser)
        if 'functional' in which: await functional(browser)
        if 'axe' in which: await axe_checks(browser)
        if 'print' in which: await motion_and_print(browser)
        if 'lang' in which: await language_switches(browser)
        if 'order' in which: await order_checks(browser)
        if 'assets' in which: await asset_audit(browser)
        await browser.close()
    fails = [r for r in RESULTS if not r['ok']]
    print(f"\n==== {len(RESULTS) - len(fails)}/{len(RESULTS)} checks passed; {len(fails)} failed ====")
    for f in fails:
        print('FAILED:', f['name'], '::', f['detail'][:500])
    Path('/tmp/qa-results.json').write_text(json.dumps(RESULTS, ensure_ascii=False, indent=1))

asyncio.run(main())
