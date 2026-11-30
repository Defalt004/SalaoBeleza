"""Navegação, dúvidas e microinterações (Tarefa 9).
Rodar: python -P tests-browser/test_nav.py  (servidor no ar: npm run fresh)"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from playwright.sync_api import sync_playwright
from helpers import page_at, check, finish

T = 6000  # limite de espera das condições (ms)


def espera(page, fn, arg=None):
    try:
        page.wait_for_function(fn, arg=arg, timeout=T)
        return True
    except Exception:
        return False


with sync_playwright() as p:
    b = p.chromium.launch()

    # ---------- 1440, nível completo ----------
    ctx, page, erros = page_at(b, 1440, "?tier=completo", reduced_motion="no-preference")
    page.wait_for_function("() => typeof window.__mover === 'function'")

    page.keyboard.press("Tab")
    primeiro = page.evaluate("() => [document.activeElement.className, document.activeElement.getAttribute('href')]")
    check("pular: primeiro focável", primeiro == ["pular", "#conteudo"], str(primeiro))
    page.keyboard.press("Enter")
    check("pular: foco vai para #conteudo", espera(page, "() => document.activeElement && document.activeElement.id === 'conteudo'"))

    page.evaluate("() => window.__mover(3200)")
    check("cabeçalho esconde ao descer", espera(page, "() => document.querySelector('[data-cabecalho]').dataset.escondido === 'true'"))
    page.evaluate("() => window.__mover(2600)")
    check("cabeçalho volta ao subir", espera(page, "() => document.querySelector('[data-cabecalho]').dataset.escondido !== 'true'"))

    page.evaluate("() => window.__mover(0)")
    page.wait_for_function("() => scrollY < 5")
    page.click(".nav a[href='#duvidas']")
    check("âncora: chega em #duvidas", espera(page, "() => { const t = document.getElementById('duvidas').getBoundingClientRect().top; return t > -10 && t < 140; }"))
    check("âncora: título do destino visível", espera(page, "() => getComputedStyle(document.querySelector('#duvidas .secao__cabeca')).opacity === '1'"))
    check("âncora: seções puladas reveladas", page.evaluate("() => ['servicos','resultados','marcas','avaliacoes'].every(id => document.querySelector('#' + id + ' .secao__cabeca').classList.contains('visivel'))"))

    # FAQ: clique e Enter, com aria-expanded
    resumo = page.locator(".faq__pergunta").first
    resumo.click()
    check("faq: abre no clique", espera(page, "() => { const s = document.querySelector('.faq__pergunta'); return s.parentElement.open && s.getAttribute('aria-expanded') === 'true'; }"))
    resumo.click()
    check("faq: fecha no clique", espera(page, "() => { const s = document.querySelector('.faq__pergunta'); return !s.parentElement.open && s.getAttribute('aria-expanded') === 'false'; }"))
    resumo.focus()
    page.keyboard.press("Enter")
    check("faq: abre com Enter", espera(page, "() => { const s = document.querySelector('.faq__pergunta'); return s.parentElement.open && s.getAttribute('aria-expanded') === 'true'; }"))

    # Depois de revelado, o atraso da cascata não pode atrasar o hover dos cartões
    page.evaluate("() => window.__mover(0)")
    page.wait_for_function("() => scrollY < 5 && document.querySelector('[data-cabecalho]').dataset.escondido !== 'true'")
    page.click(".nav a[href='#servicos']")
    check("cartões: atraso da cascata some depois da entrada", espera(page, "() => [...document.querySelectorAll('.servico')].every(e => e.dataset.reveal === 'feito' && getComputedStyle(e).transitionDelay.split(',').every(d => parseFloat(d) === 0))"))
    check("1440 sem pageerror", not erros, str(erros))
    ctx.close()

    # ---------- 390, toque ----------
    ctx, page, erros = page_at(b, 390, "?tier=leve", reduced_motion="no-preference")
    page.wait_for_function("() => document.documentElement.dataset.motion === 'on'")
    botao = page.locator("[data-menu-botao]")
    check("menu: botão visível no 390", botao.is_visible())
    check("menu: começa fechado", botao.get_attribute("aria-expanded") == "false")
    botao.click()
    check("menu: abre", espera(page, "() => document.querySelector('[data-menu-botao]').getAttribute('aria-expanded') === 'true'"))
    check("menu: foco no primeiro link", espera(page, "() => document.activeElement === document.querySelector('[data-menu] a')"))
    check("menu: fundo não rola", page.evaluate("() => getComputedStyle(document.documentElement).overflow === 'hidden'"))
    page.keyboard.press("Escape")
    check("menu: Esc fecha", espera(page, "() => document.querySelector('[data-menu-botao]').getAttribute('aria-expanded') === 'false'"))
    check("menu: foco volta ao botão", page.evaluate("() => document.activeElement === document.querySelector('[data-menu-botao]')"))
    check("menu: rolagem destravada", page.evaluate("() => getComputedStyle(document.documentElement).overflow !== 'hidden'"))
    botao.click()
    page.wait_for_function("() => document.querySelector('[data-menu-botao]').getAttribute('aria-expanded') === 'true'")
    page.locator("[data-menu] a[href='#avaliacoes']").click()
    check("menu: link fecha o menu", espera(page, "() => document.querySelector('[data-menu-botao]').getAttribute('aria-expanded') === 'false'"))
    check("menu: link leva à seção", espera(page, "() => { const t = document.getElementById('avaliacoes').getBoundingClientRect().top; return t > -10 && t < 140; }"))
    check("390 sem pageerror", not erros, str(erros))
    ctx.close()

    # ---------- movimento reduzido ----------
    ctx, page, erros = page_at(b, 1440, "", reduced_motion="reduce")
    page.wait_for_function("() => document.documentElement.dataset.tier")
    check("reduzido: movimento desligado", page.evaluate("() => document.documentElement.dataset.motion !== 'on'"))
    ocultos = page.evaluate("() => [...document.querySelectorAll('[data-reveal]')].filter(e => parseFloat(getComputedStyle(e).opacity) < 1).length")
    check("reduzido: tudo visível", ocultos == 0, f"{ocultos} ocultos")
    ctx.close()

    b.close()
finish()
