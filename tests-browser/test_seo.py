"""SEO, compartilhamento, 404 e CSP única (Tarefa 10).
Rodar: python -P tests-browser/test_seo.py  (servidor no ar: npm run fresh)"""
import io
import json
import re
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from PIL import Image
from playwright.sync_api import sync_playwright
from helpers import BASE, page_at, check, finish

RAIZ = Path(__file__).resolve().parent.parent
SITE_URL = re.search(r"SITE_URL\s*=\s*'([^']+)'", (RAIZ / "src/config/site.js").read_text(encoding="utf-8")).group(1)


def baixar(caminho):
    try:
        with urllib.request.urlopen(BASE + caminho.lstrip("/")) as r:
            return r.status, dict(r.headers), r.read()
    except urllib.error.HTTPError as e:
        return e.code, dict(e.headers), e.read()


with sync_playwright() as p:
    b = p.chromium.launch()
    ctx, page, erros = page_at(b, 1440, "?tier=estatico")
    meta = lambda sel: page.evaluate("(s) => document.querySelector(s)?.getAttribute('content') ?? null", sel)

    check("og:title", bool(meta("meta[property='og:title']")))
    check("og:description", bool(meta("meta[property='og:description']")))
    check("og:url = SITE_URL/", meta("meta[property='og:url']") == SITE_URL + "/", str(meta("meta[property='og:url']")))
    og_img = meta("meta[property='og:image']") or ""
    check("og:image absoluta em /share.jpg", og_img == SITE_URL + "/share.jpg", og_img)
    check("og:image:width/height", meta("meta[property='og:image:width']") == "1200" and meta("meta[property='og:image:height']") == "630")
    check("twitter:card", meta("meta[name='twitter:card']") == "summary_large_image")
    canon = page.evaluate("() => document.querySelector('link[rel=canonical]')?.href ?? null")
    check("canonical", canon == SITE_URL + "/", str(canon))
    check("<title>", "Fio de Luz" in page.title(), page.title())
    check("favicon svg", page.evaluate("() => document.querySelector(\"link[rel='icon']\")?.getAttribute('href')") == "/favicon.svg")
    robots_meta = meta("meta[name='robots']") or ""
    check("sem noindex na página", "noindex" not in robots_meta, robots_meta)
    check("página sem pageerror", not erros, str(erros))
    ctx.close()

    # 404 do site
    ctx, page, erros = page_at(b, 1440, "rota-que-nao-existe")
    check("404: título do site", "Página não encontrada" in page.title(), page.title())
    check("404: link de volta", page.locator("a[href='/']").count() >= 1)
    ctx.close()
    b.close()

status, _, _ = baixar("/rota-que-nao-existe")
check("404: status 404", status == 404, str(status))

status, cab, corpo = baixar("/robots.txt")
texto = corpo.decode("utf-8")
check("robots.txt", status == 200 and f"Sitemap: {SITE_URL}/sitemap.xml" in texto and "Disallow: /" not in texto, texto)
status, cab, corpo = baixar("/sitemap.xml")
try:
    locs = [e.text for e in ET.fromstring(corpo).iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]
except ET.ParseError:
    locs = []
check("sitemap.xml válido", status == 200 and locs == [SITE_URL + "/"], str(locs))

status, cab, corpo = baixar("/share.jpg")
tam = Image.open(io.BytesIO(corpo)).size if status == 200 else None
check("share.jpg 1200x630", tam == (1200, 630), str(tam))
check("share.jpg leve (< 300 KB)", status == 200 and len(corpo) < 300_000, str(len(corpo)))

status, cab, corpo = baixar("/favicon.svg")
check("favicon.svg servido", status == 200 and b"<svg" in corpo)

# CSP única: cabeçalho recebido = vercel.json = docker/nginx.conf
_, cab, _ = baixar("/")
recebida = cab.get("Content-Security-Policy")
vercel = json.loads((RAIZ / "vercel.json").read_text(encoding="utf-8"))
csp_vercel = next((h["value"] for regra in vercel["headers"] for h in regra["headers"] if h["key"] == "Content-Security-Policy"), None)
m = re.search(r'add_header Content-Security-Policy "([^"]+)"', (RAIZ / "docker/nginx.conf").read_text(encoding="utf-8"))
csp_nginx = m.group(1) if m else None
check("CSP igual: servidor e vercel.json", recebida == csp_vercel, f"{recebida} != {csp_vercel}")
check("CSP igual: servidor e nginx.conf", recebida == csp_nginx, f"{recebida} != {csp_nginx}")
check("vercel.json sem noindex", "noindex" not in json.dumps(vercel).lower())
finish()
