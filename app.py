import streamlit as st
import streamlit.components.v1 as components
import base64
import os
import re

# Configuración de la página de Streamlit
st.set_page_config(
    page_title="María Alejandra Palacios · Portafolio",
    page_icon="🎨",
    layout="wide",
    initial_sidebar_state="collapsed"
)

# CSS para quitar los márgenes de Streamlit y que el portafolio ocupe toda la pantalla
st.markdown("""
    <style>
        /* Oculta el header y footer de Streamlit */
        header {visibility: hidden;}
        #MainMenu {visibility: hidden;}
        footer {visibility: hidden;}
        
        /* Quita los márgenes del contenedor principal */
        .block-container {
            padding: 0 !important;
            margin: 0 !important;
            max-width: 100% !important;
        }
        
        /* Hace que el iframe no tenga bordes */
        iframe {
            border: none;
            width: 100%;
            height: 100vh;
        }
    </style>
""", unsafe_allow_html=True)

def get_base64_image(image_path):
    """Convierte una imagen local a string Base64 para embeberla en el HTML."""
    try:
        with open(image_path, "rb") as image_file:
            encoded_string = base64.b64encode(image_file.read()).decode()
        
        # Detecta la extensión para el tipo MIME
        ext = os.path.splitext(image_path)[1].lower()
        mime_type = "image/jpeg" if ext in [".jpg", ".jpeg"] else "image/png"
        return f"data:{mime_type};base64,{encoded_string}"
    except FileNotFoundError:
        return ""  # Si no encuentra la imagen, devuelve vacío

def procesar_html(archivo_html):
    """Lee el HTML y reemplaza las rutas de las imágenes por su versión Base64."""
    with open(archivo_html, "r", encoding="utf-8") as file:
        html_content = file.read()

    # Busca todas las etiquetas src="img/..."
    def reemplazar_imagen(match):
        ruta_relativa = match.group(1) # Ej: img/IMG_6990.jpeg
        if os.path.exists(ruta_relativa):
            base64_str = get_base64_image(ruta_relativa)
            return f'src="{base64_str}"'
        else:
            print(f"⚠️ Advertencia: No se encontró la imagen {ruta_relativa}")
            return match.group(0)

    # Reemplaza en el HTML
    html_procesado = re.sub(r'src="(img/[^"]+)"', reemplazar_imagen, html_content)
    return html_procesado

# --- RENDERIZADO ---
if os.path.exists("index.html"):
    # Procesamos el HTML y las imágenes
    html_final = procesar_html("index.html")
    
    # Renderizamos en Streamlit
    # Nota: Streamlit no ajusta la altura del iframe automáticamente, 
    # así que ponemos una altura grande (ej. 4000px) y permitimos scroll.
    components.html(html_final, height=4500, scrolling=True)
else:
    st.error("❌ No se encontró el archivo index.html. Asegúrate de que esté en la misma carpeta que app.py")
