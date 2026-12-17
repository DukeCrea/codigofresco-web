"""Genera las historias (1080 x 1920) para Instagram y WhatsApp con la identidad de Código Fresco.

Uso: python3 build.py
Salida: historias-venezuela/ e historias-panama-universal/ (seis PNG en cada una).
Los textos están en FLYERS y los precios por mercado en MERCADOS.
"""
import re
import subprocess
from pathlib import Path

AQUI = Path(__file__).parent
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
WHATSAPP = "+507 6300-6579"
WA_CORTO = "wa.me/50763006579"

FLYERS = [
    {
        "id": "1-pagina-web", "logos": ["wordpress"], "tag": "<web />",
        "kicker": "páginas web para emprendedores",
        "titulo": "Tu página web <em>profesional</em>",
        "sub": "Hecha en WordPress, a tu medida y lista en 1 a 2 semanas.",
        "puntos": ["Diseño personalizado para tu marca", "Se ve perfecta en el celular", "Botón directo a tu WhatsApp", "La editas tú, sin depender de nadie"],
        "desde": "Desde", "unidad": "pago único",
    },
    {
        "id": "2-tienda-a-medida", "logos": ["laravel", "postgresql"], "tag": "<app />",
        "kicker": "tienda o plataforma a medida",
        "titulo": "Tu catálogo con <em>panel propio</em>",
        "sub": "Una plataforma profesional con base de datos y panel administrativo.",
        "puntos": ["Tú cargas productos, precios y existencias", "Pedidos que llegan a tu WhatsApp", "Hecha para crecer con tu negocio"],
        "desde": "Desde", "unidad": "en 4 a 6 semanas",
    },
    {
        "id": "3-chatbot-whatsapp", "logos": ["whatsapp", "instagram"], "tag": "<ia />",
        "kicker": "chatbot inteligente por suscripción",
        "titulo": "Responde a tus clientes <em>24/7</em>",
        "sub": "Un asistente con IA que contesta, califica y te entrega clientes listos para comprar.",
        "puntos": ["Panel con la ficha de cada cliente", "Conectado a tus productos y precios", "Hasta {MIL5} conversaciones al mes"],
        "desde": "Desde", "unidad": "al mes",
    },
    {
        "id": "4-aparece-en-google", "logos": ["google", "googlesearchconsole"], "tag": "<seo />",
        "kicker": "indexación en google",
        "titulo": "Que tu negocio <em>aparezca</em> en Google",
        "sub": "Registramos tu página en Google y la dejamos lista para que te encuentren.",
        "puntos": ["Alta en Google Search Console", "Mapa del sitio y SEO técnico", "Reporte de cómo te buscan"],
        "desde": "Desde", "unidad": "pago único",
    },
    {
        "id": "5-campanas-y-redes", "logos": ["meta", "instagram", "tiktok", "googleads"], "tag": "<ads />",
        "kicker": "campañas y redes sociales",
        "titulo": "Anuncios que traen <em>clientes</em>",
        "sub": "Campañas en Instagram, Facebook, TikTok y Google, con tus redes publicando solas.",
        "puntos": ["Estructura de campañas y contenido", "Anuncios que llevan a tu WhatsApp", "Reporte claro de resultados"],
        "desde": "Desde", "unidad": "al mes + inversión en anuncios",
    },
    {
        "id": "6-bot-telegram", "logos": ["telegram"], "tag": "<bot />",
        "kicker": "bot para telegram",
        "titulo": "Atiende <em>solo</em> en Telegram",
        "sub": "Un bot que responde consultas, muestra tu catálogo y toma pedidos.",
        "puntos": ["Responde al instante, a cualquier hora", "Menú con productos, precios y horarios", "Te avisa cuando llega un pedido"],
        "desde": "Precio", "unidad": "",
    },
]

# Venezuela: precios indicados por Antonio el 27-nov-2026.
# Panamá y universal: plataforma y campañas son tarifas reales; web, Google y chatbot
# duplican Venezuela y están POR CONFIRMAR.
MERCADOS = {
    "historias-venezuela": {
        "precios": {"1-pagina-web": "$350", "2-tienda-a-medida": "$1.500", "3-chatbot-whatsapp": "$250",
                    "4-aparece-en-google": "$70", "5-campanas-y-redes": "$250", "6-bot-telegram": "A tu medida"},
        "pago": "Paga en bolívares, dólares u otra divisa",
        "mil5": "5.000",
    },
    "historias-panama-universal": {
        "precios": {"1-pagina-web": "$700", "2-tienda-a-medida": "$3,000", "3-chatbot-whatsapp": "$500",
                    "4-aparece-en-google": "$150", "5-campanas-y-redes": "$300", "6-bot-telegram": "A tu medida"},
        "pago": "Cotización por escrito, sin compromiso",
        "mil5": "5,000",
    },
}

COLORES = {
    "wordpress": "#21759B", "whatsapp": "#25D366", "instagram": "url(#ig)", "facebook": "#0866FF",
    "threads": "#000000", "telegram": "#26A5E4", "googleads": "#4285F4", "meta": "#0467DF",
    "tiktok": "#000000", "google": "#4285F4", "googlesearchconsole": "#458CF5", "laravel": "#FF2D20", "postgresql": "#4169E1",
}
DEGRADADO_IG = (
    '<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0">'
    '<stop offset="0" stop-color="#FEDA75"/><stop offset=".3" stop-color="#FA7E1E"/><stop offset=".55" stop-color="#D62976"/>'
    '<stop offset=".8" stop-color="#962FBF"/><stop offset="1" stop-color="#4F5BD5"/></linearGradient></defs></svg>'
)


def icono(nombre: str, color: str | None = None) -> str:
    svg = (AQUI / "assets" / f"{nombre}.svg").read_text(encoding="utf-8")
    trazo = re.search(r"<path[^>]*/>", svg).group(0)
    return f'<svg viewBox="0 0 24 24" fill="{color or COLORES[nombre]}" aria-hidden="true">{trazo}</svg>'


CSS = """
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px;overflow:hidden}
body{font-family:Inter,"Helvetica Neue",Arial,sans-serif;background:#050505;color:#fff;position:relative;padding:210px 84px 260px;display:flex;flex-direction:column;--g:#99fb2f}
.dots{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.1) 2px,transparent 2px);background-size:40px 40px;-webkit-mask-image:radial-gradient(ellipse at 80% 18%,#000 8%,transparent 62%)}
.mascota{position:absolute;right:-150px;top:120px;width:640px;mix-blend-mode:lighten}
.px{position:absolute;width:26px;height:26px;background:var(--g)}
body>*:not(.dots):not(.mascota):not(.px){position:relative;z-index:1}
.marca{display:flex;align-items:center;gap:18px;font-family:Sora,sans-serif;font-weight:800;font-size:40px;letter-spacing:-.02em}
.marca img{width:58px;height:58px}
.marca b{color:var(--g);font-weight:800}
.logos{display:flex;gap:18px;margin-top:150px}
.logos div{width:112px;height:112px;border-radius:26px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:8px 8px 0 rgba(255,255,255,.14)}
.logos svg{width:68px;height:68px}
.kicker{font-family:ui-monospace,Menlo,monospace;font-size:31px;color:var(--g);margin-top:150px;letter-spacing:.01em}
.kicker span{color:#6f7a71}
h1{font-family:Sora,sans-serif;font-size:98px;line-height:1.03;letter-spacing:-.04em;font-weight:800;margin-top:20px}
h1 em{font-style:normal;color:var(--g)}
.sub{font-size:40px;line-height:1.32;font-weight:500;color:#c2ccc4;margin-top:26px}
ul{list-style:none;margin-top:38px;display:grid;gap:18px}
li{display:flex;align-items:center;gap:20px;font-size:36px;font-weight:600;line-height:1.25}
li i{flex:none;width:26px;height:26px;background:var(--g)}
.precio{margin-top:auto;border-top:2px solid #262922;padding-top:30px}
.precio small{display:block;font-family:ui-monospace,Menlo,monospace;font-size:28px;color:#8b978f}
.precio b{font-family:Sora,sans-serif;font-size:128px;font-weight:800;letter-spacing:-.05em;line-height:1.05;color:var(--g)}
.precio.txt b{font-size:92px}
.precio span{font-size:34px;font-weight:600;margin-left:14px;color:#d7ded9}
.pago{font-size:30px;font-weight:600;color:#8b978f;margin-top:10px}
.cta{display:flex;align-items:center;gap:20px;background:var(--g);color:#050505;border-radius:22px;padding:22px 38px;font-family:Sora,sans-serif;font-size:40px;font-weight:800;letter-spacing:-.02em;margin-top:34px;align-self:flex-start;box-shadow:10px 10px 0 rgba(255,255,255,.16)}
.cta svg{width:56px;height:56px;flex:none}
.cta small{display:block;font-family:Inter,sans-serif;font-size:25px;font-weight:600;opacity:.75;letter-spacing:0}
"""


def html(f: dict, mercado: dict) -> str:
    logos = "".join(f"<div>{icono(n)}</div>" for n in f["logos"])
    puntos = "".join(f"<li><i></i>{p.replace('{MIL5}', mercado['mil5'])}</li>" for p in f["puntos"])
    precio = mercado["precios"][f["id"]]
    return (
        '<!doctype html><html lang="es"><head><meta charset="UTF-8"><title>Historia</title>'
        '<link href="https://fonts.googleapis.com/css2?family=Sora:wght@700;800&family=Inter:wght@500;600;700&display=swap" rel="stylesheet">'
        f"<style>{CSS}</style></head><body>{DEGRADADO_IG}"
        '<div class="dots"></div><img class="mascota" src="../assets/mascota.webp" alt="">'
        '<span class="px" style="right:520px;top:300px"></span>'
        '<div class="marca"><img src="../assets/marca-chicle.png" alt="">Código <b>Fresco</b></div>'
        f'<div class="logos">{logos}</div>'
        f'<div class="kicker"><span>{f["tag"]} //</span> {f["kicker"]}</div>'
        f'<h1>{f["titulo"]}</h1><p class="sub">{f["sub"]}</p><ul>{puntos}</ul>'
        f'<div class="precio{"" if f["unidad"] else " txt"}"><small>{f["desde"].lower()}</small><b>{precio}</b><span>{f["unidad"]}</span>'
        f'<div class="pago">{mercado["pago"]}</div></div>'
        f'<div class="cta">{icono("whatsapp", "#050505")}<div>Escríbenos: {WHATSAPP}<small>{WA_CORTO}</small></div></div>'
        "</body></html>"
    )


def main() -> None:
    (AQUI / "html").mkdir(exist_ok=True)
    for carpeta, mercado in MERCADOS.items():
        (AQUI / carpeta).mkdir(exist_ok=True)
        for f in FLYERS:
            pagina = AQUI / "html" / f"{carpeta}-{f['id']}.html"
            pagina.write_text(html(f, mercado), encoding="utf-8")
            destino = AQUI / carpeta / f"{f['id']}.png"
            subprocess.run(
                [CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
                 "--window-size=1080,1920", "--virtual-time-budget=6000", f"--screenshot={destino}", pagina.as_uri()],
                check=True, capture_output=True,
            )
            print("ok", carpeta, destino.name)


if __name__ == "__main__":
    main()
