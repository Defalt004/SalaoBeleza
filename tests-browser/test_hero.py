"""A luz do topo: entrada automática, revelação pela rolagem (reversível), salto de rolagem,
altura da janela mudando no celular, versões estática e com movimento reduzido, foto que falha."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from playwright.sync_api import sync_playwright
from helpers import BASE, page_at, check, finish

ESPERA = 20000


def luz(page):
    return page.evaluate("() => window.__luz && { ...window.__luz }")


with sync_playwright() as p:
    browser = p.chromium.launch()

    # 1. Desktop completo: entrada, rolagem até o fim do trecho, volta ao topo
    ctx, page, errors = page_at(browser, 1440, "?tier=completo", reduced_motion="no-preference")
    page.wait_for_function("() => window.__luz && window.__luz.revelado >= 0.29", timeout=ESPERA)
    check("entrada automática chega a ~30%", luz(page)["revelado"] >= 0.29)
    check("data-motion ligado", page.evaluate("() => document.documentElement.dataset.motion") == "on")
    trecho = page.evaluate("() => window.__luz.trecho")
    check("trecho fixo existe (> 300 px)", trecho and trecho > 300, str(trecho))
    page.evaluate("(y) => window.__mover(y)", trecho * 0.5)
    page.wait_for_function("() => Math.abs(window.__luz.revelado - (0.3 + 0.7 * 0.5)) < 0.03", timeout=ESPERA)
    topo_palco = page.evaluate("() => document.querySelector('[data-hero-palco]').getBoundingClientRect().top")
    check("palco fixo no meio do trecho", abs(topo_palco) < 2, str(topo_palco))
    page.evaluate("(y) => window.__mover(y)", trecho + 5)
    page.wait_for_function("() => window.__luz.revelado === 1", timeout=ESPERA)
    check("fim do trecho: tudo revelado", luz(page)["revelado"] == 1)
    page.evaluate("() => window.__mover(0)")
    page.wait_for_function("() => Math.abs(window.__luz.revelado - 0.3) < 0.01", timeout=ESPERA)
    check("volta ao topo: 30% (reversível)", abs(luz(page)["revelado"] - 0.3) < 0.01)
    check("desktop sem pageerror", not errors, "; ".join(errors))
    ctx.close()

    # 2. Salto de rolagem: abrir já em #servicos
    ctx, page, errors = page_at(browser, 1440, "?tier=completo#servicos", reduced_motion="no-preference")
    page.wait_for_function("() => window.__luz && window.__luz.revelado === 1", timeout=ESPERA)
    check("salto para #servicos: revelado = 1 sem animar de 0", luz(page)["revelado"] == 1)
    ctx.close()

    # 3. Celular: altura da janela muda (barra de endereço) no meio do trecho
    ctx, page, errors = page_at(browser, 390, "?tier=completo", reduced_motion="no-preference")
    page.wait_for_function("() => window.__luz && window.__luz.revelado >= 0.29", timeout=ESPERA)
    trecho = page.evaluate("() => window.__luz.trecho")
    page.evaluate("(y) => window.__mover(y)", trecho * 0.5)
    page.wait_for_function("(y) => Math.abs(window.scrollY - y) < 2 && Math.abs(window.__luz.progresso - 0.5) < 0.02", arg=trecho * 0.5, timeout=ESPERA)
    antes = page.evaluate("() => [window.scrollY, window.__luz.progresso]")
    page.set_viewport_size({"width": 390, "height": 700})
    page.wait_for_function("() => window.innerHeight === 700", timeout=ESPERA)
    page.wait_for_timeout(300)  # dá tempo de um tratador de resize agir (se agisse, o teste pegaria)
    depois = page.evaluate("() => [window.scrollY, window.__luz.progresso]")
    check("barra de endereço: scrollY estável", abs(depois[0] - antes[0]) < 2, f"{antes} -> {depois}")
    check("barra de endereço: progresso estável", abs(depois[1] - antes[1]) < 0.02, f"{antes} -> {depois}")
    check("celular sem pageerror", not errors, "; ".join(errors))
    ctx.close()

    # 4. Estático e movimento reduzido: foto revelada, sem data-motion, camada opaca invisível
    for nome, query, opts in (("estatico", "?tier=estatico", {"reduced_motion": "no-preference"}), ("reduzido", "?tier=completo", {"reduced_motion": "reduce"})):
        ctx, page, errors = page_at(browser, 1440, query, **opts)
        page.wait_for_function("() => window.__luz !== undefined", timeout=ESPERA)
        check(f"{nome}: revelado = 1", luz(page)["revelado"] == 1)
        check(f"{nome}: sem data-motion", page.evaluate("() => document.documentElement.dataset.motion") is None)
        opaca = page.evaluate("() => getComputedStyle(document.querySelector('.hero__camada--opaca')).opacity")
        check(f"{nome}: camada opaca invisível", opaca == "0", opaca)
        ctx.close()

    # 5. Foto que falha: topo não fica preto nem vazio
    ctx = browser.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    page.route("**/img/**", lambda r: r.abort())
    page.goto(BASE + "?tier=completo", wait_until="load")
    titulo_visivel = page.evaluate("() => { const r = document.querySelector('#hero-titulo').getBoundingClientRect(); return r.height > 0 && parseFloat(getComputedStyle(document.querySelector('#hero-titulo')).opacity) > 0.9; }")
    check("foto falha: título visível", titulo_visivel)
    fundo = page.evaluate("() => getComputedStyle(document.querySelector('.hero')).backgroundColor")
    check("foto falha: fundo tinta", fundo == "rgb(31, 21, 23)", fundo)
    ctx.close()
    browser.close()
finish()
