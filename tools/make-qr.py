#!/usr/bin/env python3
"""Generate the QR code that points at the live public record.

Usage (from the repository root):
    python3 tools/make-qr.py            # uses meta.siteUrl + meta.recordPath in assets/js/data.js

Outputs:
    assets/img/qr-pharmacy.png   high-resolution raster (984 × 984, ECC level Q, 4-module quiet zone)
    assets/img/qr-pharmacy.svg   vector version used in the page header, poster and previews

After changing the QR, regenerate the poster previews and PDFs (tools/make-poster-assets.py).
Requires: pip install "qrcode[pil]" pillow
"""
import re
import sys
from pathlib import Path

import qrcode
import qrcode.image.svg

ROOT = Path(__file__).resolve().parent.parent


def record_url() -> str:
    data = (ROOT / "assets/js/data.js").read_text(encoding="utf-8")
    site = re.search(r"siteUrl:\s*'([^']+)'", data).group(1)
    path = re.search(r"recordPath:\s*'([^']+)'", data).group(1)
    return site.rstrip("/") + "/" + path.lstrip("/")


def main() -> int:
    url = record_url()
    print("Encoding:", url)

    png = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_Q, box_size=24, border=4)
    png.add_data(url)
    png.make(fit=True)
    img = png.make_image(fill_color="#000000", back_color="#ffffff")
    img.save(ROOT / "assets/img/qr-pharmacy.png")

    svg = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_Q, box_size=10, border=4)
    svg.add_data(url)
    svg.make(fit=True)
    svg.make_image(image_factory=qrcode.image.svg.SvgPathFillImage).save(
        ROOT / "assets/img/qr-pharmacy.svg"
    )

    print("Wrote assets/img/qr-pharmacy.png and assets/img/qr-pharmacy.svg")
    return 0


if __name__ == "__main__":
    sys.exit(main())
