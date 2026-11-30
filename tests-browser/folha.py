"""Folha de contato da página: rola tela a tela, captura e emenda (o full_page do Playwright não espera
a decodificação de fotos grandes e deixa buracos).
Uso: python -P tests-browser/folha.py <saida.png> [largura] [altura] [query] [--colunas N]
Com várias colunas, as telas ficam lado a lado (bom para olhar o celular de uma vez)."""
import os
import sys
from playwright.sync_api import sync_playwright
from PIL import Image

args = sys.argv[1:]
colunas = 1
if "--colunas" in args:
    i = args.index("--colunas")
    colunas = int(args[i + 1])
    del args[i : i + 2]
out = args[0]
largura = int(args[1]) if len(args) > 1 else 1440
altura = int(args[2]) if len(args) > 2 else 900
query = args[3] if len(args) > 3 else ""
BASE = os.environ.get("FIO_TEST_URL", "http://127.0.0.1:4183").rstrip("/") + "/"

with sync_playwright() as p:
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={"width": largura, "height": altura}, has_touch=largura < 700, is_mobile=largura < 700, reduced_motion="no-preference")
    page = ctx.new_page()
    page.goto(BASE + query, wait_until="networkidle")
    page.evaluate("() => document.fonts.ready.then(() => true)")
    page.evaluate("() => document.querySelectorAll('img[loading=lazy]').forEach(i => { i.loading = 'eager'; })")
    page.wait_for_function("() => [...document.images].every(i => i.complete)", timeout=60000)
    page.evaluate("() => Promise.all([...document.images].map(i => i.decode().catch(() => null))).then(() => true)")
    total = page.evaluate("() => document.documentElement.scrollHeight")
    telas = []
    y = 0
    while y < total:
        page.evaluate("(y) => window.scrollTo(0, y)", y)
        page.wait_for_function("(y) => Math.abs(window.scrollY - Math.min(y, document.documentElement.scrollHeight - innerHeight)) < 2", arg=y)
        page.wait_for_timeout(150)  # só para a pintura assentar na captura (não é teste)
        caminho = f"{out}.parte{len(telas)}.png"
        page.screenshot(path=caminho)
        telas.append(caminho)
        y += altura
    browser.close()

imgs = [Image.open(t) for t in telas]
linhas = -(-len(imgs) // colunas)
folha = Image.new("RGB", (largura * colunas, altura * linhas), "white")
for k, im in enumerate(imgs):
    folha.paste(im, ((k % colunas) * largura, (k // colunas) * altura))
    os.remove(telas[k])
folha.save(out)
print(out, folha.size, f"{len(imgs)} telas")
