"""React Bits: Logo Loop das marcas e Peek Rating (somente leitura nas avaliações e interativo em
"Como está seu cabelo hoje?")."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from playwright.sync_api import sync_playwright
from helpers import page_at, check, finish

ESPERA = 20000
MARCAS = ["Braé", "L’Oréal Professionnel", "Cadiveu Professional", "Kérastase", "Lowell Professional", "Wella", "Natura", "Schwarzkopf Professional", "O Boticário", "Redken"]


def posicao(page):
    return page.evaluate("() => getComputedStyle(document.querySelector('.logoloop__track')).transform")


with sync_playwright() as p:
    browser = p.chromium.launch()

    # Logo Loop no desktop
    ctx, page, errors = page_at(browser, 1440, "?tier=completo", reduced_motion="no-preference")
    page.wait_for_selector(".logoloop__track", timeout=ESPERA)
    page.evaluate("() => window.__mover(document.getElementById('marcas').getBoundingClientRect().top + scrollY - 100)")
    page.wait_for_function("() => { const r = document.querySelector('.logoloop').getBoundingClientRect(); return r.top > 0 && r.bottom < innerHeight; }", timeout=ESPERA)
    t0 = posicao(page)
    page.wait_for_function("(t) => getComputedStyle(document.querySelector('.logoloop__track')).transform !== t", arg=t0, timeout=ESPERA)
    check("Logo Loop: a faixa se move", True)
    alts = page.evaluate("() => [...document.querySelectorAll('.logoloop__list:not([aria-hidden]) img')].map(i => i.alt)")
    check("Logo Loop: todos os logos com alt = nome", sorted(alts) == sorted(MARCAS), str(alts))
    check("Logo Loop: grade de reserva escondida", page.evaluate("() => getComputedStyle(document.querySelector('.marcas-grade')).display") == "none")
    caixa = page.locator(".logoloop").bounding_box()
    page.mouse.move(caixa["x"] + caixa["width"] / 2, caixa["y"] + caixa["height"] / 2)
    # com o mouse em cima a velocidade vai a zero: a posição se estabiliza
    page.wait_for_function("""() => new Promise(ok => { const a = getComputedStyle(document.querySelector('.logoloop__track')).transform;
        setTimeout(() => ok(getComputedStyle(document.querySelector('.logoloop__track')).transform === a), 500); })""", timeout=ESPERA)
    check("Logo Loop: pausa no hover", True)

    # Avaliações somente leitura
    ro = page.evaluate("() => [...document.querySelectorAll('#avaliacoes .avaliacao .peek-rating')].map(e => e.getAttribute('role') + '|' + e.getAttribute('aria-label'))")
    check("Avaliações: Peek Rating somente leitura em cada cartão", len(ro) == 5 and all(r.startswith("img|Nota ") for r in ro), str(ro))
    avisos = page.locator("#avaliacoes .avaliacao__aviso").all_inner_texts()
    check("Avaliações: todas com 'Avaliação de exemplo'", len(avisos) == 5 and all(a == "Avaliação de exemplo" for a in avisos))
    cor_escuro = page.evaluate("() => getComputedStyle(document.querySelector('.hero [data-lit=\"true\"]')).color")
    cor_claro = page.evaluate("() => getComputedStyle(document.querySelector('#avaliacoes .avaliacao [data-lit=\"true\"]')).color")
    check("cores: champanhe no escuro", cor_escuro == "rgb(216, 181, 131)", cor_escuro)
    check("cores: rosé no claro", cor_claro == "rgb(185, 112, 95)", cor_claro)

    # Teclado no "Como está seu cabelo hoje?"
    page.evaluate("() => window.__mover(document.getElementById('cabelo-hoje').getBoundingClientRect().top + scrollY - 200)")
    primeira = page.locator("#cabelo-hoje [role=radio]").first
    primeira.focus()
    page.keyboard.press("End")
    page.wait_for_selector("#cabelo-hoje [data-sugestao] a", timeout=ESPERA)
    href = page.get_attribute("#cabelo-hoje [data-sugestao] a", "href")
    check("teclado: End = nota 5 sugere Corte", "wa.me/5500000000000?text=" in href and "Corte" in href.replace("%20", " "), href)
    check("desktop sem pageerror", not errors, "; ".join(errors))
    ctx.close()

    # Toque no celular: estrela 1
    ctx, page, errors = page_at(browser, 390, "?tier=completo", reduced_motion="no-preference")
    page.wait_for_selector("#cabelo-hoje [role=radio]", timeout=ESPERA)
    page.evaluate("() => window.__mover(document.getElementById('cabelo-hoje').getBoundingClientRect().top + scrollY - 200)")
    page.wait_for_function("() => { const r = document.querySelector('#cabelo-hoje').getBoundingClientRect(); return r.top > 0 && r.top < innerHeight / 2; }", timeout=ESPERA)
    page.locator("#cabelo-hoje [role=radio]").first.tap()
    page.wait_for_selector("#cabelo-hoje [data-sugestao] a", timeout=ESPERA)
    texto = page.inner_text("#cabelo-hoje [data-sugestao]")
    href = page.get_attribute("#cabelo-hoje [data-sugestao] a", "href")
    check("toque: estrela 1 = Pedindo socorro", "Pedindo socorro" in texto, texto)
    check("toque: sugere Tratamentos no WhatsApp", "wa.me/5500000000000?text=" in href and "Tratamentos" in href.replace("%20", " "), href)
    check("celular sem pageerror", not errors, "; ".join(errors))
    ctx.close()

    # Movimento reduzido e estático: grade parada com todos os logos
    for nome, query, opts in (("reduzido", "?tier=completo", {"reduced_motion": "reduce"}), ("estatico", "?tier=estatico", {})):
        ctx, page, errors = page_at(browser, 1440, query, **opts)
        page.wait_for_function("() => document.documentElement.dataset.tier", timeout=ESPERA)
        n = page.evaluate("() => document.querySelectorAll('.logoloop').length")
        vis = page.evaluate("() => [...document.querySelectorAll('.marcas-grade img')].filter(i => i.getBoundingClientRect().width > 0).length")
        check(f"{nome}: sem faixa animada", n == 0, str(n))
        check(f"{nome}: grade com os 10 logos", vis == 10, str(vis))
        ctx.close()
    browser.close()
finish()
