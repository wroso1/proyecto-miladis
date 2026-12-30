# Tu Lado Inmobiliario · sitio web inmobiliario

Sitio web de venta y arriendo de inmuebles hecho con HTML, CSS y JavaScript, sin dependencias ni paso de compilación. Toma la dirección visual de portales inmobiliarios editoriales como [revista.maxibienes.com](https://revista.maxibienes.com/): buscador protagonista sobre fotografía de Medellín, navegación por zonas y tarjetas limpias. La identidad azul cielo pastel y el logotipo son de **Tu Lado Inmobiliario**; el dorado queda reservado únicamente al logotipo. Los textos, los inmuebles y las fotografías son de demostración.

- **Sitio publicado:** [wroso1.github.io/proyecto-miladis](https://wroso1.github.io/proyecto-miladis/)
- **Repositorio:** [github.com/wroso1/proyecto-miladis](https://github.com/wroso1/proyecto-miladis)

## Qué incluye

| Página | Para qué sirve |
| --- | --- |
| `index.html` | Portada: buscador, zonas, inmuebles destacados y valoración de inmuebles. |
| `propiedades.html` | Catálogo con filtros en vivo por operación, zona, tipo, habitaciones, precio y texto; orden, paginación y guardados. |
| `propiedad.html?id=TLI-101` | Ficha del inmueble: galería con visor, características, ficha técnica, mapa, formulario de contacto e inmuebles similares. |
| `vender.html` | Landing para propietarios: formulario de valoración, proceso en cuatro pasos y preguntas frecuentes. |
| `guias.html` | Guía breve de El Poblado, Laureles, Envigado y Sabaneta. |
| `creditos.html` | Créditos de imágenes y tipografías, y avisos sobre el contenido de demostración. |

Datos de ejemplo: **20 inmuebles** (14 en venta y 6 en arriendo) en **8 zonas** de Medellín, el área metropolitana y La Ceja.

## Cómo verlo

Puedes abrir [la versión publicada](https://wroso1.github.io/proyecto-miladis/) o abrir `index.html` con doble clic. Para que todo funcione igual que en producción, es mejor servir la carpeta localmente:

```bash
python3 -m http.server 8080
# luego abre http://localhost:8080
```

No necesita Node, PHP, base de datos ni instalación de paquetes. También puedes subir la carpeta completa a cualquier hosting estático: `index.html` debe quedar en la raíz.

## Qué se puede personalizar

### 1. Contacto y modo demostración · `assets/js/config.js`

```js
window.TULADO = {
  telefono: "+57 604 000 0000",
  correo: "contacto@tuladoinmobiliario.com",
  whatsapp: "",
  avisoDemo: true
};
```

- **`telefono` y `correo`**: son datos provisionales. Reemplázalos por los reales; se actualizan solos en el pie de página, el menú móvil, la ficha del inmueble y la página de vender.
- **`whatsapp`**: escríbelo en formato internacional, sin espacios ni signos. Ejemplo: `"573001234567"`.
  - Si lo dejas vacío, los formularios funcionan en **modo demostración**: validan los datos, los guardan en el navegador (clave `tulado:solicitudes` de `localStorage`) y muestran un aviso. No se envía nada a ningún servidor.
  - Si lo configuras, al enviar un formulario se abre WhatsApp con el mensaje ya escrito y el botón «Escribir por WhatsApp» aparece en la ficha del inmueble.
- **`avisoDemo`**: ponlo en `false` cuando reemplaces los inmuebles y las fotos de ejemplo; oculta la nota del pie de página.

### 2. Logotipo y marca

- El logo transparente está en `assets/img/logo-tu-lado.png` (800×258) y se usa en la cabecera y en el pie. Incluye la bajada «Tu hogar, nuestro compromiso».
- El favicon y el icono para iOS (`favicon.png` y `apple-touch-icon.png`) se derivaron del icono de la llave del logo.
- Si cambias el logo, reemplaza esos archivos manteniendo las mismas proporciones y revisa los atributos `width` y `height` de las etiquetas `<img class="brand__logo">` de cada página.
- El nombre «Tu Lado Inmobiliario» aparece en títulos, metadatos, textos y etiquetas de cada página; no está centralizado en una sola variable. El script `assets/js/main.js` también lo usa en los títulos de las fichas y en los mensajes de formularios.

### 3. Inmuebles y zonas · `assets/js/data.js`

Todo el catálogo vive en ese archivo. Para publicar un inmueble nuevo copia un objeto de `propiedades`, cámbiale el `id` y edita sus campos:

```js
{
  id: "TLI-115",                 // único; se muestra como código
  operacion: "venta",           // "venta" o "arriendo"
  tipo: "Apartamento",          // Apartamento, Apartaestudio o Casa
  titulo: "Apartamento con balcón",
  zona: "Laureles",
  zonaSlug: "laureles",         // debe existir en el arreglo zonas
  ciudad: "Medellín",
  precio: 480000000,            // número sin puntos; para arriendo, valor mensual
  administracion: 300000,       // 0 si no aplica
  habitaciones: 2, banos: 2, area: 74, parqueaderos: 1,
  estrato: 4, anio: 2015,
  destacado: true,              // los destacados salen en la portada (máx. 6)
  portada: "assets/img/p/mi-foto.webp",
  galeria: ["assets/img/p/mi-foto.webp", "assets/img/p/otra.webp"],
  descripcion: "Dos frases claras sobre el inmueble.",
  caracteristicas: ["Balcón", "Cocina integral"],
  lat: 6.2447, lng: -75.5937   // ubicación aproximada para el mapa
}
```

- Las imágenes van en `assets/img/p/`. Se recomienda 4:3 (por ejemplo 1400 × 1050 px) y formato WebP o JPG. La portada y la galería pueden repetir fotos entre inmuebles si quieres empezar rápido.
- `destacado: true` en más de seis inmuebles no muestra más de seis en la portada.
- `zonas`: cada zona tiene `slug`, `nombre`, `ciudad`, `principal` (las cuatro primeras de la portada) e `imagen`.
- Los rangos del filtro de precio están en `rangosPrecio`. Si tus precios son más altos, agrega o ajusta rangos allí.
- Después de editar, comprueba que no falten comas ni llaves: `node --check assets/js/data.js` (opcional).

### 4. Textos, fotografías y colores

- Los textos de las páginas están directamente en cada `.html`.
- Las fotografías son de demostración: reemplaza los archivos por fotos propias de los inmuebles, conservando los nombres, o cambia las rutas en `data.js`. Recuerda actualizar (o borrar) la página de créditos.
- Los colores, tipografías, radios y sombras están como tokens al inicio de `assets/css/styles.css`. Cambia los tonos de azul cielo, texto y líneas en `:root` y se actualiza todo el sitio. El dorado solo está dentro del archivo del logotipo.
- Las fuentes (Plus Jakarta Sans e Inter) están descargadas en `assets/fonts/`; el sitio no depende de Google Fonts en tiempo de ejecución.

## Publicación en GitHub Pages

El sitio se publica desde la rama `main` del repositorio. Cualquier cambio que se suba a esa rama se reconstruye y aparece en [wroso1.github.io/proyecto-miladis](https://wroso1.github.io/proyecto-miladis/) en un par de minutos.

```bash
git clone https://github.com/wroso1/proyecto-miladis.git
# haz tus cambios
git add -A
git commit -m "Descripción del cambio"
git push origin main
```

Para usar un dominio propio, agrégalo en GitHub: **Settings → Pages → Custom domain**. También conviene agregar un archivo `CNAME` con el dominio y configurar el DNS en el proveedor.

## Detalles que ya están resueltos

- Diseño adaptable a móvil, tableta y escritorio, con menú móvil accesible y cabecera clara en azul cielo pastel.
- Cabecera que se oculta al bajar y reaparece al subir, con transición suave. Se mantiene visible cuando el foco está en ella o el menú móvil está abierto, y respeta la preferencia de movimiento reducido.
- Buscador que conserva los filtros en la URL (`propiedades.html?operacion=venta&zona=laureles&tipo=Apartamento`), con chips para quitar filtros y botón para limpiar.
- Favoritos guardados en el navegador: el corazón de cada tarjeta y el filtro «Guardados» funcionan sin cuenta.
- Ficha con galería y visor de fotos con teclado (flechas y Escape), especificaciones, características, mapa de OpenStreetMap y similares.
- Formularios con validación nativa, campo oculto anti-bots y aviso de privacidad.
- Foco visible, textos alternativos, `aria-label` en controles y respeto por `prefers-reduced-motion`.
- Metadatos para buscar y compartir (título, descripción y Open Graph por página; en la ficha se actualizan con el inmueble).
- Sin librerías externas ni paso de compilación. Los únicos recursos externos son el mapa embebido de OpenStreetMap y los enlaces de WhatsApp, teléfono y correo.

## Pruebas realizadas

Se probaron con un DOM automatizado (jsdom): carga de las seis páginas, destacados y zonas de la portada, cambio de operación y de precios, filtros por URL, filtros en vivo, estado vacío, limpieza, paginación, guardados, ficha del inmueble, estado de inmueble no encontrado y envío de los dos formularios en modo demostración. También se verificó que no falten imágenes ni enlaces internos y que las páginas y recursos publicados en GitHub Pages respondan correctamente.

**Pendiente recomendado:** reemplazar los datos de contacto provisionales, los inmuebles y las fotografías de demostración por los reales. El contenido y las imágenes de ejemplo están marcados como tales en el pie de página.

## Créditos

Ver `creditos.html` o consultar el pie de página. Las fotografías de portada, ciudad, inmuebles y zonas provienen de Unsplash y Pexels y se usaron bajo sus licencias libres. La fotografía de familia de la portada es de MART PRODUCTION en Pexels (foto 7414948). Las tipografías son Inter y Plus Jakarta Sans, bajo SIL Open Font License. Los iconos son SVG propios. El logotipo y la identidad visual de Tu Lado Inmobiliario fueron suministrados por el propietario del proyecto.
