"""Gera public/share.jpg (1200x630) a partir de scripts/share.html (o hero do site em HTML).
Captura a 2x e reduz com Lanczos, para ficar nítido. Não precisa do servidor (abre o arquivo direto).
Rodar: python -P scripts/gen-share.py"""
import io
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

raiz = Path(__file__).resolve().parent.parent
pagina = raiz / "scripts" / "share.html"
saida = raiz / "public" / "share.jpg"

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=2)
    page.goto(pagina.as_uri(), wait_until="load")
    page.wait_for_function("() => document.fonts.ready.then(() => document.fonts.check('86px \"Bodoni Moda\"'))")
    page.wait_for_function("() => [...document.images].every(i => i.complete && i.naturalWidth > 0)")
    png = page.screenshot(type="png")
    browser.close()

imagem = Image.open(io.BytesIO(png)).convert("RGB").resize((1200, 630), Image.LANCZOS)
assert imagem.size == (1200, 630), imagem.size
imagem.save(saida, "JPEG", quality=86, optimize=True, progressive=True)
print(f"{saida} {saida.stat().st_size} bytes")
