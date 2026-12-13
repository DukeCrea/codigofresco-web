"""Genera el CSV de importación para Google Ads Editor de las campañas de Venezuela.

Uso:  python3 docs/google-ads-venezuela/build.py
Sale: docs/google-ads-venezuela/google-ads-editor-venezuela.csv

Todo nace en PAUSA. La ubicación (6 ciudades, opción «Presencia») y el horario
se configuran a mano en Editor después de importar: ver estrategia.md.
El script falla si algún título pasa de 30 caracteres, una descripción de 90
o una ruta visible de 15, para no descubrirlo al publicar.
"""

import csv
from pathlib import Path

SITIO = "https://codigofresco.com"
SALIDA = Path(__file__).with_name("google-ads-editor-venezuela.csv")

NEGATIVAS_COMUNES = [
    "gratis", "gratuito", "curso", "cursos", "tutorial", "aprender", "cómo hacer", "como hacer",
    "pdf", "empleo", "trabajo", "vacante", "sueldo", "descargar", "tesis", "universidad",
]

CAMPANAS = [
    {
        "nombre": "VE | Búsqueda | Web WordPress",
        "presupuesto": "6.00",
        "url": f"{SITIO}/venezuela/pagina-web",
        "sufijo": "utm_source=google&utm_medium=cpc&utm_campaign=ve_web&utm_content={adgroupid}&utm_term={keyword}",
        "ruta": ("pagina-web", "venezuela"),
        "negativas": NEGATIVAS_COMUNES + [
            "barata", "barato", "económica", "economica", "económico", "plantilla", "plantillas",
            "tema", "themes", "plugin", "plugins", "freelance", "wix", "blogger", "canva",
            "google sites", "ejemplo", "ejemplos", "hosting gratis",
        ],
        "titulos": [
            "Página Web Desde $250",
            "Diseño Web para tu Negocio",
            "Tu Web en WordPress",
            "Tú Mismo la Puedes Editar",
            "Lista en 1 a 3 Semanas",
            "Con Botón de WhatsApp",
            "Que Te Encuentren en Google",
            "Más Que Solo Instagram",
            "Se Ve Bien en el Celular",
            "Cotiza por WhatsApp",
            "Atendemos Toda Venezuela",
        ],
        "descripciones": [
            "Web profesional en WordPress, rápida en el celular y con tu WhatsApp. Desde $250.",
            "¿Solo tienes Instagram? Que tus clientes te encuentren en Google con una web propia.",
            "Diseño, textos base, WhatsApp y SEO inicial. Tú nos das la info, nosotros la montamos.",
            "Cuéntanos de tu negocio por WhatsApp y recibe una cotización sin compromiso.",
        ],
        "grupos": {
            "Página web para negocio": {
                "titulo2": "Página Web para tu Negocio",
                "frase": ["página web para negocio", "página web para mi negocio", "página web para empresa",
                          "hacer una página web", "crear página web"],
                "exacta": ["diseño de página web", "página web profesional"],
            },
            "Diseño web por ciudad": {
                "titulo2": "Diseño Web en Venezuela",
                "frase": ["diseño web caracas", "diseño web valencia", "diseño web maracaibo",
                          "diseño web barquisimeto", "páginas web caracas", "diseñador web caracas"],
                "exacta": [],
            },
            "Precio y cotización": {
                "titulo2": "Precio Claro en Dólares",
                "frase": ["precio página web", "cuánto cuesta una página web", "cotizar página web",
                          "presupuesto página web"],
                "exacta": [],
            },
            "WordPress": {
                "titulo2": "Diseño Web en WordPress",
                "frase": ["página web en wordpress", "diseño web wordpress", "desarrollador wordpress",
                          "hacer página wordpress"],
                "exacta": [],
            },
        },
    },
    {
        "nombre": "VE | Búsqueda | Chatbot WhatsApp",
        "presupuesto": "4.00",
        "url": f"{SITIO}/venezuela/chatbot-whatsapp",
        "sufijo": "utm_source=google&utm_medium=cpc&utm_campaign=ve_bot&utm_content={adgroupid}&utm_term={keyword}",
        "ruta": ("chatbot", "whatsapp"),
        "negativas": NEGATIVAS_COMUNES + [
            "apk", "whatsapp plus", "gb whatsapp", "hackear", "espiar", "clonar", "python", "github",
            "código", "codigo", "programar", "cómo crear", "como crear", "open source", "n8n",
        ],
        "titulos": [
            "Chatbot con IA para WhatsApp",
            "Desde $250 al Mes",
            "Responde a Toda Hora",
            "No Pierdas Más Pedidos",
            "Precios y Horarios al Instante",
            "Panel con Ficha de Cliente",
            "WhatsApp, Instagram y TikTok",
            "IA Incluida, Sin Programar",
            "Atendemos Toda Venezuela",
            "Cotiza por WhatsApp",
        ],
        "descripciones": [
            "Tu WhatsApp responde precios, horarios y pedidos al instante, aunque estés ocupado.",
            "Panel con el historial de cada cliente y paso a una persona cuando hace falta.",
            "Deja de contestar lo mismo 100 veces al día. El bot lo hace y tú cierras las ventas.",
            "Atiende en WhatsApp, Instagram, TikTok, Telegram y web. Desde $250/mes más mensajes.",
        ],
        "grupos": {
            "Chatbot de WhatsApp": {
                "titulo2": "Bot de WhatsApp para Negocio",
                "frase": ["chatbot whatsapp", "chatbot para whatsapp", "bot de whatsapp para negocio",
                          "bot whatsapp empresa", "chatbot instagram", "chatbot para instagram"],
                "exacta": ["chatbot con inteligencia artificial"],
            },
            "Automatizar WhatsApp": {
                "titulo2": "Automatiza tu WhatsApp",
                "frase": ["automatizar whatsapp", "respuestas automáticas whatsapp",
                          "whatsapp business automático", "mensajes automáticos whatsapp business",
                          "asistente virtual whatsapp"],
                "exacta": [],
            },
            "Por tipo de negocio": {
                "titulo2": "Para Tiendas y Restaurantes",
                "frase": ["chatbot para restaurante", "chatbot para tienda", "bot para pedidos whatsapp",
                          "chatbot para clínica", "atención al cliente automática"],
                "exacta": [],
            },
        },
    },
]

COLUMNAS = (
    ["Campaign", "Campaign Type", "Networks", "Budget", "Budget type", "Bid Strategy Type",
     "Max CPC", "Languages", "Final URL suffix", "Campaign Status", "Ad Group", "Ad Group Status",
     "Keyword", "Criterion Type", "Final URL", "Path 1", "Path 2", "Status"]
    + [f"Headline {i}" for i in range(1, 16)]
    + ["Headline 1 position"]
    + [f"Description {i}" for i in range(1, 5)]
)


def revisar(texto, limite, que):
    if len(texto) > limite:
        raise SystemExit(f"{que} de {len(texto)} caracteres (máximo {limite}): {texto}")


def filas():
    for c in CAMPANAS:
        yield {
            "Campaign": c["nombre"], "Campaign Type": "Search", "Networks": "Google search",
            "Budget": c["presupuesto"], "Budget type": "Daily", "Bid Strategy Type": "Maximize clicks",
            "Max CPC": "0.50", "Languages": "es", "Final URL suffix": c["sufijo"], "Campaign Status": "Paused",
        }
        for kw in c["negativas"]:
            yield {"Campaign": c["nombre"], "Keyword": kw, "Criterion Type": "Campaign Negative Phrase"}

        for grupo, g in c["grupos"].items():
            yield {"Campaign": c["nombre"], "Ad Group": grupo, "Ad Group Status": "Enabled", "Max CPC": "0.50"}
            for kw in g["frase"]:
                yield {"Campaign": c["nombre"], "Ad Group": grupo, "Keyword": kw, "Criterion Type": "Phrase", "Status": "Enabled"}
            for kw in g["exacta"]:
                yield {"Campaign": c["nombre"], "Ad Group": grupo, "Keyword": kw, "Criterion Type": "Exact", "Status": "Enabled"}

            # El título 1 (el precio o el producto) va fijo; el 2 cambia según la búsqueda del grupo.
            titulos = [c["titulos"][0], g["titulo2"]] + [t for t in c["titulos"][1:] if t != g["titulo2"]]
            titulos = titulos[:15]
            for t in titulos:
                revisar(t, 30, "Título")
            for d in c["descripciones"]:
                revisar(d, 90, "Descripción")
            for r in c["ruta"]:
                revisar(r, 15, "Ruta")
            anuncio = {
                "Campaign": c["nombre"], "Ad Group": grupo, "Final URL": c["url"],
                "Path 1": c["ruta"][0], "Path 2": c["ruta"][1], "Status": "Enabled", "Headline 1 position": "1",
            }
            anuncio.update({f"Headline {i}": t for i, t in enumerate(titulos, 1)})
            anuncio.update({f"Description {i}": d for i, d in enumerate(c["descripciones"], 1)})
            yield anuncio


def main():
    lista = list(filas())
    # UTF-8 sin BOM, como el resto del repositorio. En Editor: Importar > Desde archivo.
    with SALIDA.open("w", encoding="utf-8", newline="") as f:
        escritor = csv.DictWriter(f, fieldnames=COLUMNAS)
        escritor.writeheader()
        escritor.writerows(lista)
    grupos = sum(len(c["grupos"]) for c in CAMPANAS)
    claves = sum(len(g["frase"]) + len(g["exacta"]) for c in CAMPANAS for g in c["grupos"].values())
    print(f"{SALIDA.name}: {len(CAMPANAS)} campañas, {grupos} grupos, {claves} palabras clave, {grupos} anuncios.")


if __name__ == "__main__":
    main()
