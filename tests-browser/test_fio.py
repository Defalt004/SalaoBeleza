"""O fio que desce pela página: desenho pela rolagem, laço no botão final, estático inteiro, acessível."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from playwright.sync_api import sync_playwright
from helpers import page_at, check, finish

ESPERA = 20000

with sync_playwright() as p:
    browser = p.chromium.launch()
    for largura in (1440, 390):
        ctx, page, errors = page_at(browser, largura, "?tier=completo", reduced_motion="no-preference")
        page.wait_for_function("() => window.__fio && window.__luz", timeout=ESPERA)
        check(f"{largura}: no topo o fio não começou", page.evaluate("() => window.__fio.desenhado") == 0)
        y = page.evaluate("() => document.querySelector('#avaliacoes').getBoundingClientRect().top + scrollY")
        page.evaluate("(y) => window.__mover(y)", y)
        page.wait_for_function("() => window.__fio.desenhado > 0.3 && window.__fio.desenhado < 0.9", timeout=ESPERA)
        check(f"{largura}: em #avaliacoes o fio está no meio", True)
        page.evaluate("() => window.__mover(document.documentElement.scrollHeight)")
        page.wait_for_function("() => window.__fio.desenhado === 1", timeout=ESPERA)
        check(f"{largura}: no fim o fio está inteiro", page.evaluate("() => window.__fio.desenhado") == 1)
        page.wait_for_function("() => parseFloat(getComputedStyle(document.querySelector('#laco path')).strokeDashoffset) === 0", timeout=ESPERA)
        check(f"{largura}: laço desenhado no botão final", True)
        attrs = page.evaluate("() => { const s = document.querySelector('.fio-pagina'); return [s.getAttribute('aria-hidden'), getComputedStyle(s).pointerEvents]; }")
        check(f"{largura}: fio decorativo (aria-hidden, sem clique)", attrs == ["true", "none"], str(attrs))
        # o fio não pode tapar botões: o elemento no centro de cada botão de serviço é o próprio link
        tapados = page.evaluate("""() => [...document.querySelectorAll('#servicos .link-seta, [data-botao-final]')].filter(a => {
            const r = a.getBoundingClientRect(); a.scrollIntoView({block: 'center'});
            const r2 = a.getBoundingClientRect(); const el = document.elementFromPoint(r2.left + r2.width / 2, r2.top + r2.height / 2);
            return !(el && (el === a || a.contains(el)));
        }).length""")
        check(f"{largura}: nenhum botão tapado pelo fio", tapados == 0, str(tapados))
        check(f"{largura}: sem pageerror", not errors, "; ".join(errors))
        ctx.close()

    ctx, page, errors = page_at(browser, 1440, "?tier=estatico")
    page.wait_for_function("() => window.__fio", timeout=ESPERA)
    check("estático: fio inteiro", page.evaluate("() => window.__fio.desenhado") == 1)
    check("estático: sem data-motion", page.evaluate("() => document.documentElement.dataset.motion") is None)
    off = page.evaluate("() => parseFloat(getComputedStyle(document.querySelector('.fio-pagina path')).strokeDashoffset || 0)")
    check("estático: traço sem deslocamento", off == 0, str(off))
    ctx.close()
    browser.close()
finish()
