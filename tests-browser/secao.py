"""Captura uma seção com o movimento ligado, depois das revelações.
Uso: python -P tests-browser/secao.py <saida.png> <largura> <altura> <id-da-secao> [query] [deslocamento_px]"""
import os
import sys
from playwright.sync_api import sync_playwright

out, largura, altura, alvo = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
query = sys.argv[5] if len(sys.argv) > 5 else "?tier=completo"
desloc = int(sys.argv[6]) if len(sys.argv) > 6 else -70
BASE = os.environ.get("FIO_TEST_URL", "http://127.0.0.1:4183").rstrip("/") + "/"

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": largura, "height": altura}, has_touch=largura < 700, is_mobile=largura < 700, reduced_motion="no-preference")
    pg = ctx.new_page()
    erros = []
    pg.on("pageerror", lambda e: erros.append(str(e)))
    pg.goto(BASE + query, wait_until="load")
    pg.wait_for_function("() => typeof window.__mover === 'function'")
    pg.evaluate("([id, d]) => window.__mover(document.getElementById(id).getBoundingClientRect().top + scrollY + d)", [alvo, desloc])
    pg.wait_for_function("(id) => [...document.getElementById(id).querySelectorAll('[data-reveal]')].filter(e => { const r = e.getBoundingClientRect(); return r.height > 0 && r.top < innerHeight * 0.8; }).every(e => e.classList.contains('visivel'))", arg=alvo)
    pg.evaluate("() => Promise.all([...document.images].filter(i => { const r = i.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0 && r.left < innerWidth && r.right > 0; }).map(i => Promise.race([i.decode().catch(() => 0), new Promise(ok => setTimeout(ok, 4000))])))")
    pg.wait_for_timeout(1300)  # só para a transição de entrada terminar na imagem (não é teste)
    pg.screenshot(path=out)
    for e in erros:
        print("[pageerror]", e)
    b.close()
