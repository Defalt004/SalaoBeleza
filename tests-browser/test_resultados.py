"""Comparador de antes e depois: mouse, teclado, toque (horizontal arrasta, vertical rola a página),
rótulo de simulação e galeria."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from playwright.sync_api import sync_playwright
from helpers import page_at, check, finish

ESPERA = 20000
SEL = "#resultados [role=slider]"


def valor(page):
    return int(page.get_attribute(SEL, "aria-valuenow"))


def toque(page, cdp, x1, y1, x2, y2, passos=8):
    cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": x1, "y": y1}]})
    for i in range(1, passos + 1):
        x = x1 + (x2 - x1) * i / passos
        y = y1 + (y2 - y1) * i / passos
        cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": x, "y": y}]})
    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})


with sync_playwright() as p:
    browser = p.chromium.launch()

    # Desktop: mouse e teclado
    ctx, page, errors = page_at(browser, 1440, "?tier=completo", reduced_motion="no-preference")
    page.wait_for_selector(SEL, timeout=ESPERA)
    page.locator(SEL).scroll_into_view_if_needed()
    page.wait_for_function("(s) => { const r = document.querySelector(s).getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight + 2; }", arg=SEL, timeout=ESPERA)
    r = page.locator(SEL).bounding_box()
    y = r["y"] + r["height"] / 2
    page.mouse.move(r["x"] + r["width"] * 0.2, y)
    page.mouse.down()
    page.mouse.move(r["x"] + r["width"] * 0.8, y, steps=10)
    page.mouse.up()
    check("mouse: arrastar até 80%", abs(valor(page) - 80) <= 2, str(valor(page)))
    page.focus(SEL)
    page.keyboard.press("ArrowLeft")
    page.keyboard.press("ArrowLeft")
    check("teclado: duas setas para a esquerda = -10", abs(valor(page) - 70) <= 2, str(valor(page)))
    page.keyboard.press("Home")
    check("teclado: Home = 0", valor(page) == 0)
    page.keyboard.press("End")
    check("teclado: End = 100", valor(page) == 100)
    foco = page.evaluate("(s) => { const e = document.querySelector(s); const c = getComputedStyle(e); return [c.outlineStyle, c.outlineWidth]; }", SEL)
    check("foco visível no comparador", foco[0] != "none" and foco[1] != "0px", str(foco))
    check("rótulo de simulação visível", page.locator("#resultados >> text=Simulação ilustrativa").is_visible())
    n = page.evaluate("() => [...document.querySelectorAll('#resultados .galeria__item')].length")
    check("galeria com 6 a 8 itens", 6 <= n <= 8, str(n))
    rot = page.evaluate("() => [...document.querySelectorAll('#resultados .galeria__item')].every(li => li.innerText.includes('(exemplo)'))")
    check("cada item da galeria com (exemplo)", rot)
    check("desktop sem pageerror", not errors, "; ".join(errors))
    ctx.close()

    # Celular: arrasto horizontal muda o valor; gesto vertical rola a página
    ctx, page, errors = page_at(browser, 390, "?tier=completo", reduced_motion="no-preference")
    cdp = ctx.new_cdp_session(page)
    page.wait_for_selector(SEL, timeout=ESPERA)
    page.evaluate("(s) => window.__mover(document.querySelector(s).getBoundingClientRect().top + scrollY - 120)", SEL)
    page.wait_for_function("(s) => { const r = document.querySelector(s).getBoundingClientRect(); return r.top > 60 && r.top < 200; }", arg=SEL, timeout=ESPERA)
    r = page.locator(SEL).bounding_box()
    antes = valor(page)
    toque(page, cdp, r["x"] + r["width"] * 0.5, r["y"] + r["height"] * 0.5, r["x"] + r["width"] * 0.9, r["y"] + r["height"] * 0.5)
    page.wait_for_function("(v) => +document.querySelector('#resultados [role=slider]').getAttribute('aria-valuenow') !== v", arg=antes, timeout=ESPERA)
    check("toque horizontal muda o valor", valor(page) > antes, f"{antes} -> {valor(page)}")
    y0 = page.evaluate("() => scrollY")
    v0 = valor(page)
    toque(page, cdp, r["x"] + r["width"] * 0.2, r["y"] + r["height"] * 0.7, r["x"] + r["width"] * 0.2, r["y"] + r["height"] * 0.2, passos=12)
    page.wait_for_function("(y) => Math.abs(scrollY - y) > 40", arg=y0, timeout=ESPERA)
    check("gesto vertical sobre o comparador rola a página", True)
    check("gesto vertical não mexe na luz", valor(page) == v0, f"{v0} -> {valor(page)}")
    check("celular sem pageerror", not errors, "; ".join(errors))
    ctx.close()
    browser.close()
finish()
