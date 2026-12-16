# Plan — Página de autor futurista de Emile Harvie

## Concepto

La web no se presenta como "página de autor", sino como **un expediente de transmisión**: el visitante entra en una consola orbital que está descifrando un artefacto (el render 3D) y, a medida que hace scroll, la transmisión se descifra y revela la voz de Emile y su próxima novela.

- **Atmósfera:** fondo obsidiana, brillo ámbar neón, grano cinematográfico y vignette.
- **Tipografías:** *Syne* (títulos), *JetBrains Mono* (datos HUD), *Newsreader* (fragmentos de lectura). Autohospedadas.
- **Regla de oro:** el 3D no es decoración; el artefacto cambia de posición, luz y forma según el capítulo.

## Arquitectura técnica

| Capa | Elección |
|---|---|
| Framework | Astro + `@astrojs/react` + `@astrojs/mdx` |
| Estilos | Tailwind CSS v4 con tokens propios |
| 3D | Three.js + React Three Fiber + Drei + `@react-three/postprocessing` |
| Scroll y animación | Lenis sincronizado con GSAP + ScrollTrigger |
| Contenido | Content Collections (`.mdx` para libros, `.json` para lore) tipadas con Zod (Fase 2) |
| Hosting | Cloudflare Pages o Vercel (estático, coste $0) |

Un único `<Canvas>` fijo detrás del HTML semántico; el scroll emite "capítulos" que mueven el artefacto.

## Mapa de páginas (Fase 2)

- `/` — Inicio/Transmisión
- `/novela` — Ficha de la próxima novela y fragmento
- `/universo` — Cronología y glosario interactivos
- `/autor` — Biografía y contacto
- `404` — "Señal perdida"

## Coreografía del scroll (inicio)

1. **Boot:** secuencia breve de arranque, saltble, una vez por sesión.
2. **Hero:** artefacto + nombre + "una nueva novela se aproxima".
3. **Manifiesto:** quién es Emile.
4. **La novela:** ficha y fragmento.
5. **El universo:** nodos de lore.
6. **La señal:** CTA de aviso de lanzamiento y footer.

## Pipeline del render `.glb`

`gltf-transform`: Draco/Meshopt, texturas WebP/KTX2, objetivo **< 2 MB**. Carga diferida, DPR limitado, `Bloom` + `Noise` + `Vignette`, fallback sin WebGL y respeto a `prefers-reduced-motion`.

## Fases

| Fase | Entregable |
|---|---|
| **0** | Plan + checklist de assets |
| **1** | Proyecto Astro, tokens, HUD, home con placeholder 3D, Lenis/GSAP |
| **2** | Content Collections reales, páginas internas, SEO/OG |
| **3** | `.glb` real, postprocesado y coreografía por capítulos |
| **4** | Rendimiento, accesibilidad, fallback, despliegue |

## Assets pendientes

- Render `.glb`: qué representa, animaciones, exportación limpia desde Blender.
- Novela: título, logline, sinopsis, género, ventana de lanzamiento, fragmento.
- Marca: bio, redes/contacto, CTA (newsletter externa o enlaces), idioma, paleta/referencias.
