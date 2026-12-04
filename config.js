/* ==========================================================================
   LUMORA · CONFIGURACIÓN DEL SITIO
   --------------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para actualizar el sitio.
   - Textos, títulos y temporada
   - WhatsApp, Instagram y Facebook
   - Paquetes y precios
   - Fotografías (portada, experiencia, escenarios y galería)

   Reglas rápidas:
   - Respeta las comillas "" y las comas al final de cada línea.
   - Para agregar una foto, colócala en assets/img/... y escribe su ruta
     en el campo "src", por ejemplo: "assets/img/galeria/familia-01.jpg".
   - Si "src" está vacío (""), el sitio muestra un espacio reservado
     marcado como "Fotografía pendiente".
   - Si un campo de paquete está vacío, esa línea no se muestra.
   ========================================================================== */

const LUMORA_CONFIG = {

  /* ------------------------------------------------------------------------
     MARCA Y TEMPORADA
     ------------------------------------------------------------------------ */
  brandName: "LUMORA",
  brandTagline: "Estudio de fotografía",
  season: "Temporada 2026",
  // Logotipo opcional (ej. "assets/logo/lumora-logo.svg"). Vacío = se usa el nombre en texto.
  logo: "",

  /* ------------------------------------------------------------------------
     WHATSAPP
     Número con código de país (52 = México), sin espacios ni signos.
     ------------------------------------------------------------------------ */
  whatsappNumber: "526867364185",
  whatsappMessage: "Hola, me interesa conocer los paquetes y disponibilidad de las sesiones navideñas de LUMORA.",
  // Mensaje usado por cada botón "QUIERO RESERVAR". {paquete} se reemplaza por el nombre del paquete.
  whatsappPackageMessage: "Hola, me interesa reservar el paquete \"{paquete}\" de las sesiones navideñas de LUMORA. ¿Me pueden compartir disponibilidad?",

  /* ------------------------------------------------------------------------
     REDES SOCIALES
     Para activar: escribe la URL completa y cambia Enabled a true.
     Mientras estén en false (o sin URL) el botón muestra "Próximamente".
     ------------------------------------------------------------------------ */
  instagramUrl: "",
  instagramEnabled: false,

  facebookUrl: "",
  facebookEnabled: false,

  /* ------------------------------------------------------------------------
     SECCIÓN 1 · PORTADA (HERO)
     ------------------------------------------------------------------------ */
  hero: {
    eyebrow: "Sesiones navideñas · Temporada 2026",
    title: "Esta Navidad, guarda los momentos que más importan.",
    subtitle: "Vive una experiencia fotográfica especial en LUMORA. Creamos recuerdos que permanecerán contigo mucho después de que termine la Navidad.",
    buttonText: "RESERVA TU SESIÓN",
    secondaryButtonText: "VER PAQUETES",
    // Foto de portada: idealmente horizontal, mínimo 2000 px de ancho.
    image: {
      src: "",
      alt: "Familia en sesión navideña en el estudio LUMORA",
      // Foto alternativa para celulares (vertical). Opcional.
      srcMobile: "",
      // Punto de enfoque de la foto (ej. "50% 30%") para que no se corten rostros.
      position: "50% 40%"
    }
  },

  /* ------------------------------------------------------------------------
     SECCIÓN 2 · LA EXPERIENCIA LUMORA
     ------------------------------------------------------------------------ */
  experience: {
    eyebrow: "La experiencia LUMORA",
    title: "Más que fotografías, recuerdos para toda la vida.",
    text: "Cada sesión está diseñada para capturar momentos auténticos: las miradas, los abrazos y las conexiones que hacen única a tu familia. En nuestro estudio te acompañamos de principio a fin para que solo te preocupes por disfrutar.",
    highlights: [
      { title: "Dirección y asesoría", text: "Te guiamos durante toda la sesión para que te sientas cómodo y natural frente a la cámara." },
      { title: "Iluminación profesional", text: "Luz cuidada en estudio para lograr retratos cálidos, limpios y atemporales." },
      { title: "Escenarios navideños", text: "Escenarios cuidadosamente diseñados para vivir la magia de la temporada." },
      { title: "Atención personalizada", text: "Escuchamos lo que buscas y adaptamos cada detalle a tu familia." },
      { title: "Edición profesional", text: "Cada fotografía es editada con un acabado editorial y elegante." }
    ],
    // Dos fotografías de estilo editorial (una vertical grande y una secundaria).
    images: [
      { src: "", alt: "Retrato familiar navideño en el estudio LUMORA" },
      { src: "", alt: "Detalle de una sesión navideña LUMORA" }
    ]
  },

  /* ------------------------------------------------------------------------
     SECCIÓN 3 · ESCENARIOS NAVIDEÑOS
     Agrega o elimina escenarios copiando un bloque { ... },
     ------------------------------------------------------------------------ */
  sets: {
    
  /* ------------------------------------------------------------------------
     SECCIÓN 3 · ESCENARIOS NAVIDEÑOS
     ------------------------------------------------------------------------ */
  sets: {
    eyebrow: "Escenarios",
    title: "Un escenario para vivir la magia de la Navidad.",
    text: "Conoce nuestro escenario navideño disponible en el estudio.",
    items: [
      {
        name: "Escenario navideño",
        description: "Un espacio diseñado para crear recuerdos especiales esta Navidad.",
        photos: [
          {
            src: "assets/img/escenarios/escenario-01.jpg",
            alt: "Escenario navideño del estudio LUMORA"
          },
          {
            src: "assets/img/escenarios/escenario-02.jpg",
            alt: "Detalle del escenario navideño LUMORA"
          },
          {
            src: "assets/img/escenarios/escenario-03.jpg",
            alt: "Sesión en el escenario navideño LUMORA"
          }
        ]
      }
    ]
  },


  /* ------------------------------------------------------------------------
     SECCIÓN 4 · PAQUETES Y PRECIOS
     Completa los campos de cada paquete. Los campos vacíos no se muestran.
     "featured: true" destaca un paquete (solo uno idealmente).
     ------------------------------------------------------------------------ */
  packages: {
    eyebrow: "Paquetes",
    title: "Encuentra tu sesión ideal.",
    text: "Elige el paquete que mejor se adapte a tu familia. Escríbenos para resolver cualquier duda.",
    buttonText: "QUIERO RESERVAR",
    // Texto que aparece cuando un paquete aún no tiene precio.
    pendingPriceText: "Precio por confirmar",
    items: [
      {
        name: "Paquete 1",
        price: "",            // ej. "$1,500 MXN"
        duration: "",         // ej. "30 minutos"
        digitalPhotos: "",    // ej. "10 fotografías digitales editadas"
        printedPhotos: "",    // ej. "2 impresiones 8x10" (vacío si no aplica)
        people: "",           // ej. "Hasta 4 personas"
        benefits: [],         // ej. ["Galería privada en línea", "1 escenario"]
        featured: false
      },
      {
        name: "Paquete 2",
        price: "",
        duration: "",
        digitalPhotos: "",
        printedPhotos: "",
        people: "",
        benefits: [],
        featured: true
      },
      {
        name: "Paquete 3",
        price: "",
        duration: "",
        digitalPhotos: "",
        printedPhotos: "",
        people: "",
        benefits: [],
        featured: false
      }
    ],
    note: ""                  // Nota opcional bajo los paquetes (ej. condiciones de anticipo).
  },

  /* ------------------------------------------------------------------------
     SECCIÓN 5 · GALERÍA
     category: "familias" | "parejas" | "ninos" | "retratos" | "navidad"
     size: "tall" (vertical alta) | "wide" (horizontal ancha) | "" (normal)
     ------------------------------------------------------------------------ */
  gallery: {
    eyebrow: "Galería",
    title: "Momentos que merecen quedarse para siempre.",
    filters: [
      { id: "todas", label: "Todas" },
      { id: "familias", label: "Familias" },
      { id: "parejas", label: "Parejas" },
      { id: "ninos", label: "Niños" },
      { id: "retratos", label: "Retratos" },
      { id: "navidad", label: "Navidad" }
    ],
    items: [
      { src: "", alt: "", category: "familias", size: "tall" },
      { src: "", alt: "", category: "navidad",  size: "" },
      { src: "", alt: "", category: "ninos",    size: "" },
      { src: "", alt: "", category: "parejas",  size: "wide" },
      { src: "", alt: "", category: "retratos", size: "tall" },
      { src: "", alt: "", category: "familias", size: "" },
      { src: "", alt: "", category: "navidad",  size: "" },
      { src: "", alt: "", category: "ninos",    size: "wide" }
    ]
  },

  /* ------------------------------------------------------------------------
     SECCIÓN 6 · CÓMO RESERVAR
     ------------------------------------------------------------------------ */
  booking: {
    eyebrow: "Cómo reservar",
    title: "Tu recuerdo navideño comienza aquí.",
    steps: [
      { title: "Contáctanos", text: "Escríbenos por WhatsApp para conocer los paquetes disponibles." },
      { title: "Elige tu sesión", text: "Selecciona el paquete y horario que mejor se adapte a ti." },
      { title: "Vive la experiencia", text: "Visítanos en nuestro estudio y disfruta tu sesión fotográfica." }
    ]
  },

  /* ------------------------------------------------------------------------
     SECCIÓN 7 · CONTACTO
     ------------------------------------------------------------------------ */
  contact: {
    eyebrow: "Contacto",
    title: "Esta Navidad, hagamos algo inolvidable.",
    text: "Escríbenos y con gusto te compartimos paquetes, fechas y horarios disponibles.",
    // Dirección del estudio (opcional). Vacío = no se muestra.
    address: "",
    // Horario de atención (opcional). Vacío = no se muestra.
    hours: ""
  },

  /* ------------------------------------------------------------------------
     BOTÓN FLOTANTE DE WHATSAPP
     ------------------------------------------------------------------------ */
  floatingWhatsapp: {
    enabled: true,
    tooltip: "¿Reservamos tu sesión?"
  },

  /* ------------------------------------------------------------------------
     SEO (lo que aparece en Google y al compartir el enlace)
     ------------------------------------------------------------------------ */
  seo: {
    title: "LUMORA · Sesiones navideñas en estudio · Temporada 2026",
    description: "Sesiones fotográficas navideñas en el estudio LUMORA. Retratos familiares elegantes, iluminación profesional y escenarios navideños. Reserva por WhatsApp."
  }
};
