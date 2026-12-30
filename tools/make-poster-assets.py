#!/usr/bin/env python3
"""Render the two A4 counter-poster downloads and the poster previews.

Usage:
    1. Serve the repository root locally:  python3 -m http.server 4173
    2. In another shell:                    python3 tools/make-poster-assets.py [base_url]

Defaults to http://127.0.0.1:4173. Run tools/build.mjs first (the script reads
the generated /poster/ and /hi/poster/ pages).

Outputs (all overwritten):
    assets/downloads/awadh-counter-poster-a4.pdf      English-first bilingual, 1 × A4
    assets/downloads/awadh-counter-poster-hi-a4.pdf   Hindi-first bilingual, 1 × A4
    assets/img/poster-preview.webp                    1588 × 2246 preview (English-first)
    assets/img/poster-preview-hi.webp                 1588 × 2246 preview (Hindi-first)

The PDFs are printed from the live print CSS with print backgrounds enabled, so
what is downloaded is exactly what the browser print dialog shows at A4 / 100%.
Requires: pip install playwright pillow && python3 -m playwright install chromium
"""
import asyncio
import sys
from io import BytesIO
from pathlib import Path

from PIL import Image
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4173").rstrip("/")


async def main() -> None:
    async with async_playwright() as p:
        browser = await p.chromium.launch()

        # Previews: element screenshot of the A4 sheet at 2× device scale.
        for path, out in [("/poster/", "poster-preview.webp"), ("/hi/poster/", "poster-preview-hi.webp")]:
            ctx = await browser.new_context(viewport={"width": 1440, "height": 1200}, device_scale_factor=2)
            page = await ctx.new_page()
            await page.goto(BASE + path, wait_until="networkidle")
            await page.evaluate("async () => { await document.fonts.ready; }")
            await page.wait_for_timeout(800)
            sheet = page.locator("[data-poster-sheet]")
            await sheet.scroll_into_view_if_needed()
            await page.wait_for_timeout(400)
            png = await sheet.screenshot(type="png")
            img = Image.open(BytesIO(png)).convert("RGB")
            img.save(ROOT / "assets/img" / out, "WEBP", quality=88, method=6)
            print("preview", out, img.size)
            await ctx.close()

        # PDFs: print the live pages with the real print stylesheet.
        for path, out in [
            ("/poster/", "awadh-counter-poster-a4.pdf"),
            ("/hi/poster/", "awadh-counter-poster-hi-a4.pdf"),
        ]:
            ctx = await browser.new_context(viewport={"width": 1440, "height": 1200})
            page = await ctx.new_page()
            await page.goto(BASE + path, wait_until="networkidle")
            await page.evaluate("async () => { await document.fonts.ready; }")
            await page.wait_for_timeout(800)
            await page.emulate_media(media="print")
            await page.wait_for_timeout(300)
            await page.pdf(
                path=str(ROOT / "assets/downloads" / out),
                format="A4",
                print_background=True,
                prefer_css_page_size=True,
            )
            print("pdf", out)
            await ctx.close()

        await browser.close()


if __name__ == "__main__":
    asyncio.run(main())
