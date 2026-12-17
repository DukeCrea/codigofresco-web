"""Genera las dos versiones del portafolio (HTML + PDF) a partir de plantilla.html.

Uso: python3 build.py
"""
import re
import subprocess
from pathlib import Path

AQUI = Path(__file__).parent
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
WA = (
    "https://wa.me/50763006579?text=Hola%20C%C3%B3digo%20Fresco%2C%20vi%20su%20portafolio"
    "%20y%20quiero%20conversar%20sobre%20un%20proyecto."
)

# Colores oficiales de cada marca.
COLORES = {
    "wordpress": "#21759B", "woocommerce": "#7F54B3", "whatsapp": "#25D366",
    "instagram": "url(#ig)", "facebook": "#0866FF", "threads": "#000000",
    "telegram": "#26A5E4", "googleads": "#4285F4", "meta": "#0467DF",
    "google": "#4285F4", "tiktok": "#000000", "cloudflare": "#F38020", "zoho": "#E42527",
    "stripe": "#635BFF", "laravel": "#FF2D20", "postgresql": "#4169E1",
    "googleanalytics": "#E37400", "googlesearchconsole": "#458CF5", "nextdotjs": "#000000",
}
TEMAS = ["oscura", "clara"]

# Precios por mercado. Venezuela: cifras indicadas por Antonio el 27-nov-2026.
# Panamá y universal: plataforma (3.000) y campañas (300) son tarifas reales; web,
# indexación y chatbot salen de duplicar Venezuela ("mitad de precio") y están POR CONFIRMAR.
MERCADOS = {
    "Venezuela": {
        "DOCUMENTO": "Presentación comercial · Venezuela",
        "P_WEB": "Desde USD 350",
        "P_GOOGLE": "USD 70 a 100",
        "P_PLATAFORMA": "USD 1.500 a 1.800",
        "P_CHATBOT": "USD 250 a 350 al mes",
        "P_CAMPANAS": "Desde USD 250 al mes",
        "NOTA_PAGO": "Se puede pagar en bolívares, dólares u otra divisa. ",
        "cambios": {},
    },
    "Panama-y-universal": {
        "DOCUMENTO": "Presentación comercial",
        "P_WEB": "Desde USD 700",
        "P_GOOGLE": "USD 150 a 200",
        "P_PLATAFORMA": "Desde USD 3,000",
        "P_CHATBOT": "USD 500 a 700 al mes",
        "P_CAMPANAS": "Desde USD 300 al mes",
        "NOTA_PAGO": "",
        # Formato numérico de Panamá: coma para miles y punto decimal.
        "cambios": {"USD 0,32": "USD 0.32", "USD 0,07": "USD 0.07", "2.283": "2,283", "4.646": "4,646",
                    "5.000 conversaciones": "5,000 conversaciones", "12.000 BTU": "12,000 BTU"},
    },
}
ETAPAS = ["Entender", "Diagnóstico", "Solución", "Resultados", "Inversión", "Siguiente paso"]
DEGRADADO_IG = (
    '<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0">'
    '<stop offset="0" stop-color="#FEDA75"/><stop offset=".3" stop-color="#FA7E1E"/><stop offset=".55" stop-color="#D62976"/>'
    '<stop offset=".8" stop-color="#962FBF"/><stop offset="1" stop-color="#4F5BD5"/></linearGradient></defs></svg>'
)


def icono(nombre: str) -> str:
    base, _, variante = nombre.partition("-")
    svg = (AQUI / "assets" / f"{base}.svg").read_text(encoding="utf-8")
    ruta = re.search(r"<path[^>]*/>", svg).group(0)
    color = {"plain": "currentColor", "white": "#ffffff"}.get(variante, COLORES[base])
    return f'<svg viewBox="0 0 24 24" fill="{color}" aria-hidden="true">{ruta}</svg>'


def etapas(actual: int, pagina: int, total: int) -> str:
    items = "".join(
        f'<li class="{"on" if i == actual else "done" if i < actual else ""}">{nombre}</li>'
        for i, nombre in enumerate(ETAPAS, 1)
    )
    return (
        '<div class="steps"><div class="brand"><img src="assets/marca-chicle.png" alt="">Código Fresco</div>'
        f'<ol>{items}<img class="walker {"a" if pagina % 2 else "b"}" src="assets/marca-caminante.png" alt="" '
        f'style="left:{round((pagina - 2) / (total - 2) * 97 + 1, 1)}%"></ol><div class="pg">{pagina} / {total}</div></div>'
    )


def main() -> None:
    plantilla = (AQUI / "plantilla.html").read_text(encoding="utf-8")
    for mercado, datos in MERCADOS.items():
      for tema in TEMAS:
        nombre = f"Presentacion-Codigo-Fresco-{mercado}-{tema}"
        html = plantilla.replace("{{THEME}}", tema).replace("{{WA}}", WA)
        for clave, valor in datos.items():
            if clave != "cambios":
                html = html.replace("{{" + clave + "}}", valor)
        for antes, despues in datos["cambios"].items():
            html = html.replace(antes, despues)
        html = re.sub(r"\{\{icon:([a-z-]+)\}\}", lambda m: icono(m.group(1)), html)
        total = html.count('<section class="s')
        partes = html.split('<section class="s')
        for n in range(1, len(partes)):
            partes[n] = re.sub(r"\{\{step:(\d)\}\}", lambda m: etapas(int(m.group(1)), n, total), partes[n])
        html = '<section class="s'.join(partes).replace("<body>", "<body>" + DEGRADADO_IG)
        salida = AQUI / f"{nombre}.html"
        salida.write_text(html, encoding="utf-8")
        subprocess.run(
            [CHROME, "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
             "--virtual-time-budget=8000", f"--print-to-pdf={AQUI / (nombre + '.pdf')}",
             salida.as_uri()],
            check=True, capture_output=True,
        )
        print("ok", nombre)


if __name__ == "__main__":
    main()
