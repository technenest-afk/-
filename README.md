# Donde late el ruido

Experiencia romántica interactiva en HTML, CSS y JavaScript puro. No requiere backend ni instalación.

## Ejecutar localmente
1. Descomprimí el proyecto.
2. Abrí `index.html` en un navegador moderno. Para una experiencia más fiel, también podés servir la carpeta con cualquier servidor estático local.

## Publicar gratis en GitHub Pages
1. Creá un repositorio público en GitHub.
2. Subí `index.html`, `styles.css`, `script.js` y este README a la raíz.
3. Entrá a **Settings → Pages**.
4. En **Build and deployment**, elegí **Deploy from a branch**.
5. Seleccioná la rama `main` y la carpeta `/ (root)`, y guardá.
6. GitHub Pages publicará el sitio en la URL que indique esa pantalla.

## Música y subtítulos
- La aplicación usa el reproductor oficial de YouTube IFrame API.
- No hay reproducción automática: la persona debe pulsar reproducir.
- Se solicita la pista de subtítulos en español cuando está disponible. La disponibilidad real depende del video/canal y YouTube puede no ofrecer subtítulos en todos los casos.
- Si un video bloquea la inserción, usá el enlace **Abrir en YouTube** debajo del reproductor.
- Los identificadores de video son referencias configurables en `script.js`, dentro del arreglo `tracks`.

## Personalización
- Cambiá los textos de los poemas en el arreglo `poems` de `script.js`.
- Cambiá mensajes secretos en el arreglo `messages`.
- Editá títulos, carta y textos directamente en `index.html`.
- Los colores, tipografías y animaciones están en `styles.css`.

## Accesibilidad y compatibilidad
Incluye etiquetas semánticas, controles con nombres accesibles, estados anunciados para mensajes, diseño adaptable y respeto por `prefers-reduced-motion`.
