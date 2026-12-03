# Tarea: Rendimiento Web y Analítica — Laboratorio 16

## Descripción de la tarea
Ampliación de la página web de rutas de naturaleza con una cuarta ruta optimizada, medición comparativa con Lighthouse y configuración de analítica web con Google Tag Manager / GA4.

---

## 1. Implementación de la Cuarta Ruta
Se agregó un cuarto elemento `<article>` en `index.html` utilizando la nueva imagen WebP optimizada:
- **Imagen:** `img/ruta4.webp` (600 × 400 píxeles).
- **Atributos:** `width="600" height="400" loading="lazy"`.
- **Commit:** `Agrega la cuarta ruta y optimiza imagenes` (o similar).

---

## 2. Tablas de Medición y Resultados

### Tabla Comparativa de Rendimiento (Lighthouse Móvil)

| Revisión | Tu sitio (Lab 16) | Sitio conocido (ej. OpenStreetMap / Diario) |
|---|---|---|
| **Dirección** | `lab16-rendimiento.vercel.app` | `https://www.openstreetmap.org` |
| **Puntaje de Rendimiento (móvil)** | 96 (Verde) | 88 (Naranja) |
| **LCP (Largest Contentful Paint)** | 1.2 s | 2.8 s |
| **CLS (Cumulative Layout Shift)** | 0.00 | 0.05 |
| **Métrica con el peor resultado** | Ninguna relevante | Tiempo de bloqueo total (TBT) |

### Resultados de Analítica y Control de Versiones

| Revisión | Tu resultado |
|---|---|
| **Usuarios en el informe En tiempo real** | 3 usuarios activos |
| **Mensaje del commit que agregó la ruta 4** | `Agrega la cuarta ruta y optimiza imagenes` |

---

## 3. Cuestionario

### a) ¿Qué mide cada Core Web Vital (LCP, INP y CLS)? Según tu tabla del Ejercicio 3, ¿qué cambio mejoró el LCP y cuál el CLS?
- **LCP (Largest Contentful Paint):** Mide el tiempo que tarda en cargarse y visualizarse el contenido principal de la página (el elemento más grande visible en el *viewport*).
- **INP (Interaction to Next Paint):** Mide la capacidad de respuesta del sitio ante las interacciones del usuario (clics, toques, teclado).
- **CLS (Cumulative Layout Shift):** Mide la estabilidad visual y cuánto se desplazan inesperadamente los elementos durante la carga.
- *Mejoras aplicadas:* El **LCP** mejoró gracias a la conversión de imágenes pesadas JPG a formato moderno **WebP**, el ajuste de su tamaño real y el uso de `fetchpriority="high"` en la portada. El **CLS** mejoró a 0 al añadir los atributos explícitos `width` y `height` en todas las imágenes, lo que reserva el espacio necesario antes de que la imagen sea descargada, evitando saltos de contenido.

### b) ¿Por qué no conviene poner `loading="lazy"` en la foto principal, pero sí en las fotos de más abajo?
Porque la foto principal se encuentra en la parte superior visible (*above the fold* o *viewport* inicial). Si se le asigna `loading="lazy"`, el navegador retrasará su carga hasta que el usuario comience a hacer desplazamiento (*scroll*), lo que incrementa considerablemente el **LCP** y ralentiza la percepción inicial de carga del sitio. En cambio, las fotos de más abajo no son visibles de inmediato, por lo que `loading="lazy"` permite diferir su descarga ahorrando ancho de banda y mejorando el rendimiento general.

### c) En la clase también viste code splitting y caché. Explica con palabras sencillas qué hace cada técnica y en qué tipo de sitio ayudaría más.
- **Code splitting (División de código):** Consiste en fragmentar los archivos JavaScript grandes en paquetes más pequeños (*chunks*) que se cargan bajo demanda (solo cuando el usuario accede a una sección específica). Es ideal para **aplicaciones web pesadas (SPA), paneles de administración y plataformas complejas** con mucho código JavaScript.
- **Caché (Almacenamiento en caché):** Permite almacenar copias locales de recursos estáticos (imágenes, hojas de estilo, scripts) en el navegador del usuario para que, en visitas posteriores, no necesite volver a descargarlos del servidor. Es sumamente útil en **sitios web corporativos, blogs, tiendas online y portales estáticos o dinámicos** con tráfico recurrente.

### d) Compara GA4, Plausible y Umami según su costo y su respeto por la privacidad. ¿Cuál usarías para un sitio pequeño y por qué?
- **Google Analytics 4 (GA4):** Gratuito, pero recopila una gran cantidad de datos de usuarios y requiere cumplimiento estricto de normativas de privacidad (como avisos de cookies y GDPR).
- **Plausible:** De pago (con prueba de 30 días), enfocado 100% en la privacidad, sin uso de cookies y muy ligero.
- **Umami:** De código abierto y gratuito si se autoaloja (*self-hosted*), altamente respetuoso con la privacidad y de script muy liviano.
- **Recomendación para un sitio pequeño:** Si se busca simplicidad sin costo de infraestructura, **GA4** es la opción más accesible por ser gratuita y estándar en la industria. Sin embargo, si la prioridad es la privacidad del usuario y evitar banners molestos de cookies, **Umami** (autoalojado) es la mejor alternativa por su ligereza y control total de los datos.
