"""Achados da revisão independente (Tarefa 11): fio no botão final, foco preso no menu, foco das âncoras,
piscada ao recarregar no meio da página.
Rodar: python -P tests-browser/test_revisao.py  (servidor no ar: npm run fresh)"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from playwright.sync_api import sync_playwright
from helpers import page_at, check, finish

T = 8000

# Marca, no instante em que o movimento liga, quantos itens já na tela ainda estão escondidos.
VIGIA = """
new MutationObserver((_, obs) => {
  if (document.documentElement.dataset.motion !== 'on') return;
  obs.disconnect();
  const naTela = [...document.querySelectorAll('[data-reveal]')].filter(e => {
    const r = e.getBoundingClientRect(); return r.height > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__piscou = { y: scrollY, escondidos: naTela.filter(e => !e.classList.contains('visivel')).length, total: naTela.length };
}).observe(document, { attributes: true, subtree: true, attributeFilter: ['data-motion'] });
"""


def espera(page, fn, arg=None):
    try:
        page.wait_for_function(fn, arg=arg, timeout=T)
        return True
    except Exception:
        return False


with sync_playwright() as p:
    b = p.chromium.launch()

    # 1) Ponta do fio no botão final, mesmo se o fio foi medido com a chamada final ainda escondida
    ctx, page, erros = page_at(b, 1440, "?tier=completo", reduced_motion="no-preference")
    page.wait_for_function("() => typeof window.__mover === 'function'")
    page.evaluate("() => window.__mover(document.getElementById('duvidas').getBoundingClientRect().top + scrollY - 80)")
    page.wait_for_function("() => !document.querySelector('[data-botao-final]').closest('[data-reveal]').classList.contains('visivel')")
    page.locator(".faq__pergunta").first.click()  # muda a altura: o fio é refeito com o botão ainda deslocado
    page.wait_for_timeout(300)  # deixa o rAF do ResizeObserver refazer o caminho (não é verificação)
    page.evaluate("() => window.__mover(document.documentElement.scrollHeight)")
    page.wait_for_function("() => document.querySelector('[data-botao-final]').closest('[data-reveal]').dataset.reveal === 'feito'", timeout=T)
    dif = page.evaluate("""() => {
      const path = document.querySelector('.fio-pagina path');
      const pt = path.getPointAtLength(path.getTotalLength()).matrixTransform(path.getScreenCTM());
      const r = document.querySelector('[data-botao-final]').getBoundingClientRect();
      return Math.abs(pt.y - (r.top + r.height / 2));
    }""")
    check("fio termina no meio do botão final (±4 px)", dif <= 4, f"{dif:.1f}px")

    # 3a) Enter num link do menu do desktop leva o foco à seção
    page.evaluate("() => window.__mover(0)")
    page.wait_for_function("() => scrollY < 5 && document.querySelector('[data-cabecalho]').dataset.escondido !== 'true'")
    page.focus(".nav a[href='#servicos']")
    page.keyboard.press("Enter")
    check("âncora: foco vai para a seção", espera(page, "() => document.activeElement && document.activeElement.id === 'servicos'"))
    check("1440 sem pageerror", not erros, str(erros))
    ctx.close()

    # 2) e 3b) Menu do celular: foco não escapa; link pelo teclado leva o foco à seção
    ctx, page, erros = page_at(b, 390, "?tier=leve", reduced_motion="no-preference")
    page.wait_for_function("() => document.documentElement.dataset.motion === 'on'")
    page.click("[data-menu-botao]")
    page.wait_for_function("() => document.querySelector('[data-menu-botao]').getAttribute('aria-expanded') === 'true'")
    check("menu: conteúdo atrás fica inert", page.evaluate("() => document.getElementById('conteudo').inert && document.querySelector('footer').inert"))
    for _ in range(9):
        page.keyboard.press("Tab")
    check("menu: Tab não sai do cabeçalho", page.evaluate("() => !!document.activeElement.closest('[data-cabecalho]')"),
          page.evaluate("() => document.activeElement.outerHTML.slice(0, 80)"))
    page.focus("[data-menu] a[href='#avaliacoes']")
    page.keyboard.press("Enter")
    check("menu: link pelo teclado leva o foco à seção", espera(page, "() => document.activeElement && document.activeElement.id === 'avaliacoes'"))
    check("menu fechado: conteúdo volta", page.evaluate("() => !document.getElementById('conteudo').inert && !document.querySelector('footer').inert"))
    check("390 sem pageerror", not erros, str(erros))
    ctx.close()

    # 4) Recarregar no meio da página não apaga o que já está na tela
    ctx, page, erros = page_at(b, 1440, "?tier=completo", reduced_motion="no-preference")
    page.wait_for_function("() => typeof window.__mover === 'function'")
    page.evaluate("() => window.__mover(document.getElementById('avaliacoes').getBoundingClientRect().top + scrollY)")
    page.wait_for_function("() => scrollY > 2000")
    page.add_init_script(VIGIA)
    page.reload(wait_until="load")
    page.wait_for_function("() => window.__piscou !== undefined", timeout=T)
    piscou = page.evaluate("() => window.__piscou")
    check("recarregar no meio: nada na tela some", piscou["y"] > 2000 and piscou["escondidos"] == 0, str(piscou))
    ctx.close()

    b.close()
finish()
