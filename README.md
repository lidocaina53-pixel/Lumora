# LUMORA · Sesiones navideñas

Landing page del estudio fotográfico LUMORA. HTML, CSS y JavaScript puros, sin frameworks y lista para GitHub Pages.

## Estructura

```
lumora/
├── index.html        Estructura de la página
├── styles.css        Diseño y responsive
├── script.js         Funcionamiento (no necesitas editarlo)
├── config.js         ← AQUÍ SE EDITA TODO
├── .nojekyll         Necesario para GitHub Pages
└── assets/
    ├── img/
    │   ├── portada/      Foto principal (hero)
    │   ├── experiencia/  2 fotos editoriales
    │   ├── escenarios/   Una foto por escenario
    │   └── galeria/      Fotos de la galería
    ├── logo/         Logotipo (opcional)
    └── icons/        Favicon e íconos de WhatsApp, Instagram y Facebook
```

## Cómo actualizar el sitio (solo `config.js`)

### Fotografías
1. Copia la foto en la carpeta correspondiente, por ejemplo `assets/img/galeria/familia-01.jpg`.
2. En `config.js`, escribe la ruta en `src`:
   ```js
   { src: "assets/img/galeria/familia-01.jpg", alt: "Familia en sesión navideña", category: "familias", size: "tall" },
   ```
3. Mientras `src` esté vacío, el sitio muestra un espacio marcado como **"Fotografía pendiente"**.

Recomendaciones para que cargue rápido:
- Exporta en **JPG o WebP**, calidad 75–80 %.
- Portada: 2000–2400 px de ancho (máx. ~500 KB). Puedes agregar una versión vertical para celular en `srcMobile`.
- Galería, escenarios y experiencia: 1200–1600 px por el lado mayor (máx. ~300 KB).
- Usa nombres sin espacios ni acentos: `familia-01.jpg`.
- Las imágenes se cargan de forma diferida (solo cuando el visitante llega a ellas).

En la galería, `size` acepta `"tall"` (vertical alta), `"wide"` (horizontal ancha) o `""` (normal). Los filtros solo muestran las categorías que tengan fotos.

### Escenarios
Copia o borra bloques dentro de `sets.items`. Puedes tener los escenarios que quieras; el carrusel se ajusta solo.

### Paquetes y precios
Cada paquete en `packages.items` tiene: `name`, `price`, `duration`, `digitalPhotos`, `printedPhotos`, `people`, `benefits` (lista) y `featured`.
- Los campos vacíos no se muestran.
- Sin precio aparece "Precio por confirmar".
- El botón **QUIERO RESERVAR** abre WhatsApp con un mensaje que incluye el nombre del paquete.
- Para agregar un cuarto paquete, copia un bloque `{ ... },`.

### Instagram y Facebook
Cuando tengas las páginas:
```js
instagramUrl: "https://www.instagram.com/tu_usuario",
instagramEnabled: true,

facebookUrl: "https://www.facebook.com/tu_pagina",
facebookEnabled: true,
```
Si `Enabled` es `false` o la URL está vacía, el botón aparece desactivado con la etiqueta "Próximamente".

### WhatsApp
`whatsappNumber` (con 52 al inicio), `whatsappMessage` (mensaje general) y `whatsappPackageMessage` (mensaje por paquete; `{paquete}` se reemplaza por el nombre).

### Logotipo
Coloca el archivo en `assets/logo/` y escribe su ruta en `logo`. Si queda vacío, se muestra "LUMORA" en texto.

## Publicar en GitHub Pages
1. Crea un repositorio en GitHub (por ejemplo `lumora`).
2. Sube **el contenido** de esta carpeta (que `index.html` quede en la raíz del repositorio).
3. Ve a **Settings → Pages**, en *Source* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guarda.
4. En uno o dos minutos el sitio estará en `https://TU-USUARIO.github.io/lumora/`.

Para ver el sitio en tu computadora antes de publicarlo, basta con abrir `index.html` en el navegador.
