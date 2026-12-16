# Emile Harvie — Transmisión 001

Página web de marca personal y lanzamiento de la próxima novela de **Emile Harvie**. No es una web convencional: es un *expediente de transmisión* que se descifra al hacer scroll, con un artefacto 3D como hilo conductor.

## Stack

- **Astro 7** + `@astrojs/react` + `@astrojs/mdx`
- **TypeScript** estricto
- **Tailwind CSS v4** (tokens propios en `src/styles/global.css`)
- **Three.js** + React Three Fiber + `@react-three/postprocessing`
- **GSAP** (ScrollTrigger) + **Lenis**
- Tipografías autohospedadas: *Syne*, *JetBrains Mono*, *Newsreader* (Fontsource)

## Requisitos

- Node.js `>= 22.23.4` (probado con Node 24)
- npm

## Comandos

```bash
npm install       # instalar dependencias
npm run dev       # servidor de desarrollo en http://localhost:4321
npm run build     # build estático en dist/
npm run preview   # previsualizar el build
```

## Estructura

```text
/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── canvas/        # Escena 3D: Scene, Artifact, Effects, shaders GLSL
│   │   ├── hud/           # Navbar, HudFrame, BootOverlay
│   │   └── FragmentReader.astro
│   ├── data/
│   │   └── site.ts        # Contenido de ejemplo (se migrará a Content Collections)
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── lib/
│   │   └── events.ts      # Contrato del evento `eh:chapter` (scroll → 3D)
│   ├── pages/
│   │   └── index.astro
│   ├── scripts/
│   │   └── scroll.ts      # Lenis + ScrollTrigger + capítulos + revelados
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── PLAN.md                # Plan por fases
└── technologies.md        # Documento técnico de partida
```

## Estado actual — Fase 1 ✅

- Proyecto Astro + React + Tailwind v4 configurado.
- Sistema visual HUD: tokens de color, tipografía, paneles translúcidos, botones, marcos y esquinas técnicas.
- Secuencia de arranque (*boot*) una vez por sesión, saltble, omitida con `prefers-reduced-motion`.
- Escena 3D placeholder: nudo toroidal deformado con ruido Simplex (shaders GLSL propios), malla wireframe, anillos, partículas y postprocesado (`Bloom` + `Noise` + `Vignette`).
- Scroll cinematográfico con Lenis + GSAP ScrollTrigger: 6 capítulos que mueven y rotan el artefacto, con riel de progreso y nodos.
- Home completa con secciones: Transmisión, Manifiesto, La novela, El universo, El autor y La señal, con contenido de ejemplo.
- Responsive, accesible (skip link, foco visible, roles, `prefers-reduced-motion`) y build estático verificado.

### Fase 1.1 ✅

- Paleta actualizada de ámbar a **rojo neón** (`--color-signal: #ff1e3c`) en interfaz, escena 3D, halos y favicon.
- Barra de herramientas de desarrollo de Astro desactivada (`devToolbar: { enabled: false }`).

### Pendiente para siguientes fases

- **Fase 2:** Content Collections (`books`, `lore`), páginas `/novela`, `/universo`, `/autor`, SEO/OG y canal de suscripción.
- **Fase 3:** integrar el render `.glb` real (optimizado con `gltf-transform`, < 2 MB) y afinar la coreografía.
- **Fase 4:** presupuesto de rendimiento, fallback sin WebGL, despliegue en Cloudflare Pages / Vercel y dominio.
- Sustituir los textos de ejemplo de `src/data/site.ts` por el contenido real y actualizar `site` en `astro.config.mjs` con el dominio definitivo.

## Notas

- El contenido de la Fase 1 es de ejemplo y está marcado como tal en la interfaz.
- No hay backend ni base de datos: todo el sitio es estático.
