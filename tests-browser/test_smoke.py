"""Fumaça: página no ar, idioma, sem erros, cabeçalhos de segurança e arquivos internos bloqueados."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from playwright.sync_api import sync_playwright
from helpers import BASE, page_at, check, finish

with sync_playwright() as p:
    browser = p.chromium.launch()
    for largura in (1440, 390):
        ctx, page, errors = page_at(browser, largura)
        resp = page.request.get(BASE)
        check(f"{largura}: status 200", resp.status == 200, str(resp.status))
        check(f"{largura}: lang pt-BR", page.evaluate("() => document.documentElement.lang") == "pt-BR")
        check(f"{largura}: sem pageerror", not errors, "; ".join(errors))
        h = resp.headers
        check(f"{largura}: CSP presente", "default-src 'self'" in h.get("content-security-policy", ""))
        check(f"{largura}: nosniff", h.get("x-content-type-options") == "nosniff")
        ctx.close()
    ctx = browser.new_context()
    for interno in (".git/HEAD", "vercel.json", ".env"):
        r = ctx.request.get(BASE + interno)
        check(f"interno {interno} = 404", r.status == 404, str(r.status))
    ctx.close()
    browser.close()
finish()
