import streamlit as st
import streamlit.components.v1 as components
import base64
import os
import reimport streamlit as st
import streamlit.components.v1 as components
import base64
import os
import re

st.set_page_config(
    page_title="María Alejandra Palacios · Portafolio",
    page_icon="🎨",
    layout="wide",
    initial_sidebar_state="collapsed",
)

st.markdown("""
    <style>
        header {visibility: hidden;}
        #MainMenu {visibility: hidden;}
        footer {visibility: hidden;}
        .block-container {padding: 0 !important; margin: 0 !important; max-width: 100% !important;}
        iframe {border: none; width: 100%; height: 100vh;}
    </style>
""", unsafe_allow_html=True)

def get_base64_image(image_path):
    try:
        with open(image_path, "rb") as f:
            encoded = base64.b64encode(f.read()).decode()
        ext = os.path.splitext(image_path)[1].lower()
        mime = "image/jpeg" if ext in [".jpg", ".jpeg"] else "image/png"
        return f"data:{mime};base64,{encoded}"
    except FileNotFoundError:
        return ""

def procesar_html(archivo_html, lang="es"):
    with open(archivo_html, "r", encoding="utf-8") as f:
        html = f.read()

    # 1. Inlinear i18n.js — components.html usa srcdoc y no resuelve rutas relativas
    if os.path.exists("i18n.js"):
        with open("i18n.js", "r", encoding="utf-8") as f:
            i18n_js = f.read()
        # Defensivo: si el JS tuviera </script> literal, lo escapamos
        i18n_js = i18n_js.replace("</script>", "<\\/script>")
        html = html.replace(
            '<script src="i18n.js"></script>',
            f'<script>\n{i18n_js}\n</script>'
        )
    else:
        print("⚠️ No se encontró i18n.js — el botón de idioma no funcionará")

    # 2. Inyectar imágenes como base64
    def reemplazar_img(match):
        ruta = match.group(1)
        if os.path.exists(ruta):
            return f'src="{get_base64_image(ruta)}"'
        print(f"⚠️ No se encontró {ruta}")
        return match.group(0)

    html = re.sub(r'src="(img/[^"]+)"', reemplazar_img, html)

    # 3. Idioma inicial (se inyecta ANTES de </body>, así ya está disponible cuando corre DOMContentLoaded)
    html = html.replace(
        "</body>",
        f'<script>window.__INITIAL_LANG__ = "{lang}";</script></body>'
    )
    return html

if os.path.exists("index.html"):
    components.html(procesar_html("index.html", lang="es"), height=4500, scrolling=True)
else:
    st.error("❌ No se encontró index.html")

st.set_page_config(
    page_title="María Alejandra Palacios · Portafolio",
    page_icon="🎨",
    layout="wide",
    initial_sidebar_state="collapsed",
)

st.markdown("""
    <style>
        header {visibility: hidden;}
        #MainMenu {visibility: hidden;}
        footer {visibility: hidden;}
        .block-container {padding: 0 !important; margin: 0 !important; max-width: 100% !important;}
        iframe {border: none; width: 100%; height: 100vh;}
    </style>
""", unsafe_allow_html=True)

def get_base64_image(image_path):
    try:
        with open(image_path, "rb") as f:
            encoded = base64.b64encode(f.read()).decode()
        ext = os.path.splitext(image_path)[1].lower()
        mime = "image/jpeg" if ext in [".jpg", ".jpeg"] else "image/png"
        return f"data:{mime};base64,{encoded}"
    except FileNotFoundError:
        return ""

def procesar_html(archivo_html, lang="es"):
    with open(archivo_html, "r", encoding="utf-8") as f:
        html = f.read()

    def reemplazar_img(match):
        ruta = match.group(1)
        if os.path.exists(ruta):
            return f'src="{get_base64_image(ruta)}"'
        print(f"⚠️ No se encontró {ruta}")
        return match.group(0)

    html = re.sub(r'src="(img/[^"]+)"', reemplazar_img, html)
    html = html.replace("</body>", f'<script>window.__INITIAL_LANG__ = "{lang}";</script></body>')
    return html

if os.path.exists("index.html"):
    components.html(procesar_html("index.html", lang="es"), height=4500, scrolling=True)
else:
    st.error("❌ No se encontró index.html")
