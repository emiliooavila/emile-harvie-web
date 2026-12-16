# Stack Tecnológico: Página de Autor Futurista

Arquitectura 100 % estática (sin backend ni base de datos), diseñada para ofrecer gráficos 3D interactivos a 60 fps, tipografía técnica de alta legibilidad y mantenimiento sencillo basado en archivos locales.

---

## 1. Arquitectura Base y Contenido Local

* **Framework Principal:** **Astro** (con integración de **React**) o **Vite + React**
  * *Por qué:* Astro permite servir las secciones de lectura, biografía y fichas de libros como HTML estático ultrarrápido (óptimo para SEO), hidratando el motor 3D únicamente donde se necesita mediante directivas como `client:only="react"`.
* **Lenguaje:** **TypeScript**
  * *Por qué:* Tipado estricto para tus colecciones de obras, capítulos y parámetros de escena.
* **Gestión de Contenido (Sin BD):** **Astro Content Collections (MDX / JSON / YAML)**
  * *Estructura sugerida:*
    * `/src/content/books/*.mdx` — Sinopsis, fichas técnicas, enlaces de compra y adelantos de capítulos.
    * `/src/content/lore/*.json` — Cronologías, glosarios o elementos interactivos de tu universo literario.

---

## 2. Motor 3D, Shaders y Gráficos

* **Motor WebGL / WebGPU:** **Three.js** + **React Three Fiber (`@react-three/fiber`)**
* **Utilidades 3D:** **`@react-three/drei`** (cámaras, controles, entornos HDRI, materiales refractivos y carga de modelos `.glb`).
* **Post-procesado Visual:** **`@react-three/postprocessing`**
  * *Efectos clave:* `Bloom` (brillo neón/ámbar en bordes y partículas), `Noise` (grano cinematográfico sutil) y `Vignette`.
* **Shaders Personalizados (GLSL):**
  * Fondos generativos (nebulosas, ondas líquidas) y deformación de mallas en tiempo real mediante ruido *Simplex/Perlin* para lograr un efecto hipnótico con bajo consumo de GPU.
* **Alternativa Visual sin Código 3D:** **Spline (`@splinetool/react-spline`)**
  * Ideal si prefieres modelar, iluminar y animar artefactos en un editor visual antes de exportarlos a React.

---

## 3. Coreografía, Scroll y Microinteracciones

* **Motor de Animación:** **GSAP** (`gsap`)
  * `ScrollTrigger`: Sincroniza la rotación, el zoom de cámara y las transiciones del modelo 3D conforme el usuario avanza por los capítulos o secciones.
  * `SplitText`: Revelado tipográfico carácter por carácter o línea por línea (100 % gratuito).
* **Scroll Suavizado:** **Lenis** (`lenis`)
  * Aporta inercia cinematográfica al desplazamiento con rueda de ratón o trackpad y se sincroniza directamente con `ScrollTrigger`.

---

## 4. Interfaz HUD y Estilos

* **Estilos:** **Tailwind CSS v4** (o **SCSS modular**)
  * Diseño basado en retículas asimétricas, paneles translúcidos (`backdrop-filter: blur()`), bordes finos luminosos y estética de consola/HUD futurista.
* **Tipografía Recomendada:**
  * **Títulos y datos HUD:** Fuente *Display* geométrica o *Monospace* (ej. *Space Grotesk*, *Syne*, *JetBrains Mono*).
  * **Lectura de fragmentos:** Fuente *Serif* o *Sans-serif* limpia de alto contraste para no fatigar la vista sobre fondos oscuros.

---

## 5. Fuentes y Pipeline de Activos 3D

### Obtención de Modelos (`.glb` / `.gltf`)
1. **Generación por IA (Imagen/Texto a 3D):**
   * *Tripo AI* / *Meshy* (prototipado rápido de reliquias, símbolos o portadas en relieve).
   * *TRELLIS-2* / *Hunyuan3D* (modelos open-source en Hugging Face con mapas PBR).
2. **Repositorios y Texturas:**
   * *Sketchfab* (filtrar por *Downloadable* + *glTF/GLB*, revisar licencias CC-BY).
   * *Spline Community* (escenas interactivas clonables).
   * *Poly Haven* / *ambientCG* (texturas PBR e iluminación HDRI gratuitas CC0).

### Optimización Obligatoria (Pre-producción)
* **Herramientas:** `gltf.report` (web) o CLI `gltf-transform`.
* **Reglas de rendimiento:**
  * Comprimir geometría con **Draco** o **Meshopt**.
  * Convertir texturas a **WebP** o **KTX2** (máximo `1024x1024` o `2048x2048`).
  * Peso objetivo por modelo: **< 2 MB**.

---

## 6. Despliegue y Hosting (Costo $0)

* **Plataformas:** **Cloudflare Pages**, **Vercel** o **GitHub Pages**.
* **Flujo de trabajo:** Subes tus cambios o nuevos capítulos en Markdown/JSON a GitHub y el sitio se compila y despliega automáticamente en segundos.

---

## 7. Estructura Inicial del Proyecto

```text
/
├── public/
│   ├── models/          # Archivos .glb optimizados (artefacto-hero.glb)
│   └── hdri/            # Mapas de iluminación ambiental (.hdr / .exr)
├── src/
│   ├── components/
│   │   ├── canvas/      # Escena 3D, shaders, iluminación y post-procesado
│   │   └── hud/         # Navbar, marcos técnicos, reproductor de fragmentos
│   ├── content/
│   │   └── books/       # Archivos .mdx con tus libros y muestras de lectura
│   ├── layouts/         # Layout principal con integración de Lenis + GSAP
│   └── pages/           # Rutas estáticas (Inicio, Obras, Universo, Autor)
└── package.json
```