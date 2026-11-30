"""Página estática completa: seções, conteúdo de exemplo, links do WhatsApp, imagens e nada escondido.
Roda em ?tier=estatico e sem JavaScript, em 1440 e 390 px."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from playwright.sync_api import sync_playwright
from helpers import page_at, check, finish

IDS = ["servicos", "resultados", "marcas", "avaliacoes", "equipe", "como-marcar", "duvidas"]

with sync_playwright() as p:
    browser = p.chromium.launch()
    for largura in (1440, 390):
        for modo, query, opts in (("estatico", "?tier=estatico", {}), ("sem-js", "", {"java_script_enabled": False})):
            nome = f"{largura} {modo}"
            ctx, page, errors = page_at(browser, largura, query, **opts)
            for i in IDS:
                check(f"{nome}: #{i} existe", page.locator(f"section#{i}").count() == 1)
            ocultos = page.evaluate("() => [...document.querySelectorAll('[data-reveal]')].filter(e => parseFloat(getComputedStyle(e).opacity) < 1).length")
            check(f"{nome}: nada com opacity < 1", ocultos == 0, str(ocultos))
            n_wa = page.locator('#servicos a[href^="https://wa.me/5500000000000?text="]').count()
            check(f"{nome}: 6 botões de WhatsApp nos serviços", n_wa == 6, str(n_wa))
            # imagens: rola até o fim para disparar lazy loading, depois espera todas
            page.evaluate("() => { document.querySelectorAll('img').forEach(i => i.loading = 'eager'); }")
            if modo == "estatico":
                page.wait_for_function("() => [...document.images].every(i => i.complete && i.naturalWidth > 0)", timeout=60000)
                quebradas = page.evaluate("() => [...document.images].filter(i => !(i.naturalWidth > 0)).map(i => i.currentSrc || i.src)")
                check(f"{nome}: todas as imagens carregadas", not quebradas, str(quebradas[:3]))
            precos = page.locator("#servicos").inner_text()
            check(f"{nome}: preços com (exemplo)", precos.count("(exemplo)") >= 6)
            check(f"{nome}: comparador rotulado", "Simulação ilustrativa" in page.locator("#resultados").inner_text())
            check(f"{nome}: rodapé fictício", "Salão fictício" in page.locator("footer").inner_text())
            larg = page.evaluate("() => [document.documentElement.scrollWidth, window.innerWidth]")
            check(f"{nome}: sem rolagem horizontal", larg[0] <= larg[1], str(larg))
            check(f"{nome}: sem pageerror", not errors, "; ".join(errors))
            ctx.close()
    browser.close()
finish()
