# Documentación · Página web GreenNop

Sitio web de una sola página (*single page*, scroll vertical) que presenta el contenido de la presentación **“GreenNop: naturaleza que envuelve, futuro que perdura”**. Está hecho con **HTML, CSS y JavaScript puros**: sin frameworks, sin librerías y sin instalación.

## 1. Cómo abrirlo

1. Descarga la carpeta `greennop-web` completa (mantén la estructura).
2. Abre `index.html` con doble clic. Funciona sin servidor.

## 2. Estructura del proyecto

```
greennop-web/
├── index.html          ← contenido y estructura (QUÉ se muestra)
├── css/styles.css      ← diseño verde/blanco (CÓMO se ve)
├── js/main.js          ← comportamiento (CÓMO se mueve)
├── images/             ← fotos e infografías de la presentación
└── DOCUMENTACION.md    ← este archivo
```

**Idea clave para explicarlo:** cada archivo tiene *una sola responsabilidad*.
HTML = estructura · CSS = apariencia · JS = interacción.

## 3. Mapa: de la presentación a la web

| Sección web (`id`) | Diapositivas origen |
|---|---|
| `#inicio` | 1 Portada |
| `#propuesta` | 2 Descripción, 3 Propuesta de valor |
| `#problema` | 4 Problemática, 5 Estado de la técnica |
| `#innovacion` | 6 Factibilidad, 7 Impacto (TRL 7) |
| `#negocio` | 8 Modelo de negocio, 9 Canvas |
| `#estrategia` | 10 FODA, 11 PESTEL, 12–15 Planeación, 20 Propiedad intelectual |
| `#mercado` | 16 Análisis, 17 Demanda, 18 Gestión, 19 Buyer persona |
| `#produccion` | 21 Proceso, 22 Planta, 23 Organigrama |
| `#finanzas` | 24–27 Viabilidad, inversión y flujo neto |
| `#equipo` | 29 Fuentes, 30–31 Gracias y equipo |

Los contenidos de las diapositivas 9, 10, 11, 19 y 21 estaban dentro de imágenes; se transcribieron a texto para que sean seleccionables, accesibles y buscables.
La diapositiva 28 (hoja de cálculo) no se incluyó: sus cifras principales ya aparecen en la sección Finanzas.

## 4. HTML (`index.html`)

- **Semántico:** `<header>`, `<main>`, `<section>`, `<footer>`. Los lectores de pantalla y los buscadores entienden la página.
- Cada `<section>` tiene un `id` que coincide con un enlace del menú (`href="#finanzas"`). Así funciona la navegación **sin JavaScript**.
- Atributos `data-*` que conectan con JS:
  - `data-count="50"` → el número que se animará.
  - `data-value="64712.48"` → el valor de cada barra de la gráfica.
- Clase `reveal` → el elemento aparece con animación al llegar a la pantalla.

## 5. CSS (`css/styles.css`)

1. **Variables** (`:root`): toda la paleta verde y blanca vive en un solo lugar.
   ```css
   --green-700: #1b6b3a;   /* cambia este valor y cambia toda la web */
   ```
2. **Layout:** `display: grid` para tarjetas (`auto-fit, minmax`) y para columnas texto + imagen (`.split`).
3. **Páginas hacia abajo:** cada `section` tiene su padding y alterna fondo blanco / verde claro (`nth-of-type(even)`).
4. **Responsive:** a menos de 860 px las columnas pasan a una sola y el menú se vuelve botón ☰.
5. **Accesibilidad:** `prefers-reduced-motion` desactiva animaciones para quien lo prefiera.
6. **Gráficas sin librerías:** las barras son `<div>` cuya altura viene de la variable `--h`.

## 6. JavaScript (`js/main.js`)

| Función | Qué hace | Técnica |
|---|---|---|
| `renderTeam()` | Crea las tarjetas del equipo desde el arreglo `TEAM` | `map()` + plantillas de texto |
| `setupProgress()` | Barra superior que avanza al leer | evento `scroll` |
| `setupMenu()` | Abre/cierra el menú móvil | evento `click`, `classList.toggle` |
| `setupActiveLink()` | Marca la sección actual en el menú | `IntersectionObserver` |
| `setupReveal()` | Anima los bloques al aparecer | `IntersectionObserver` |
| `animateCounter()` | Números que suben hasta su valor | `requestAnimationFrame` + suavizado |
| `setupChart()` | Calcula la altura de las barras | `Math.max` + variable CSS `--h` |

**Concepto central:** `IntersectionObserver` avisa cuando un elemento entra en pantalla. Es más eficiente que revisar la posición en cada scroll.

## 7. Guion para explicarlo (2 minutos)

1. “La web tiene tres archivos: **HTML** pone el contenido, **CSS** el diseño y **JS** las animaciones.”
2. “Cada tema de la presentación es una `<section>` con su `id`; el menú enlaza a ellas.”
3. “Los colores están en variables CSS: cambiar el verde es cambiar una línea.”
4. “Los números (50 %, VPN, TIR) se animan con JS leyendo un atributo `data-count`.”
5. “La gráfica del flujo neto se dibuja sola: JS calcula cada altura a partir de los datos.”
6. “Es responsive y respeta a quien desactiva animaciones.”

## 8. Cómo modificarlo

| Quiero… | Hago… |
|---|---|
| Cambiar el verde | Editar las variables de `:root` en `styles.css` |
| Agregar un integrante | Añadir un objeto al arreglo `TEAM` en `main.js` |
| Cambiar un dato financiero | Editar el `data-value` o `data-count` en `index.html` |
| Agregar una sección | Copiar un `<section id="...">` y añadir su enlace en el menú |
| Cambiar una imagen | Reemplazar el archivo en `images/` con el mismo nombre |

## 9. Publicarlo gratis

- **GitHub Pages:** sube la carpeta a un repositorio → *Settings → Pages*.
- **Netlify Drop:** arrastra la carpeta a netlify.com/drop.

## 10. Compatibilidad

Navegadores modernos (Chrome, Edge, Firefox, Safari). Usa CSS Grid, variables CSS e `IntersectionObserver`.
