# CLAUDE.md — Portfolio de Katerin Baez

## Qué es
Portafolio personal de **Katerin Johana Baez Florez**, desarrolladora Fullstack Junior y Tecnóloga en Sistemas Informáticos (Colombia 🇨🇴).
- Repo: https://github.com/katerinbaez/PortfolioDev (rama `main`)
- Deploy: **Netlify** (build automático desde GitHub). Comando `npm run build`, salida `dist/`.
- Idioma del contenido: **español** (`<html lang="es">`).

## Objetivo actual
**Rediseño total** manteniendo el stack (Astro + Tailwind). Debe sentirse *personal* (identidad propia de Katerin, no plantilla) y **muy atractivo** visualmente. Se parte de una plantilla de midudev: eliminar todo rastro de ella.

## Forma de trabajo
- Directo al grano, mínimo de tokens: leer solo lo necesario, ediciones puntuales, sin resúmenes largos.
- Trabajar siempre con agentes dirigidos (en paralelo, por archivos distintos, con prompts precisos); el agente principal coordina y verifica con `npm run build`.
- No hacer commit/push sin que Katerin lo pida. Cuando lo pida: directo a `main` (sin ramas ni PR); push a `main` = deploy en Netlify.
- Commits SIN atribución a Claude: nada de `Co-Authored-By: Claude` ni "Generated with Claude Code"; solo el usuario de git de Katerin.

## Stack
- Astro 5, TypeScript strict, alias `@/*` → `src/*`, `ClientRouter`.
- Tailwind CSS v4 (`@tailwindcss/vite`); diseño en `src/styles/global.css` (`@theme`). Tema por clase `.dark` (claro = papel por defecto), localStorage `theme`.
- Fuentes e iconos 100% locales (npm): Pretendard (texto), Cormorant Garamond (títulos serif), devicon. NO usar CDN jsdelivr/gh (responde 403 y los iconos desaparecen).

## Temas (dos identidades independientes, clase `.dark` en <html>)
- Claro = SAKURA BLOOM (rosado): #FFF5ED, #E8A1AD, #D95775, #EAD8C8, #9D405B, #342B32; escena diurna con cerezos rosados, pagodas, faroles, nubes (sin luna).
- Oscuro = MOONLIGHT SAKURA (morado, descrito abajo).
- Los colores de Tailwind (noche, indigo, lavanda, violeta, malva, luna, mango, cielo) son VARIABLES `--c-*` por tema en `global.css`; brillos con `rgb(var(--glow) / a)`; degradados `--grad-text/brand/jelly`. NUNCA usar hex fijos de una paleta en componentes (mezcla temas).
- `NightScene.astro` tiene `.scene-day` y `.scene-night`.

## Dirección de arte: MOONLIGHT SAKURA (modo oscuro)
- Noche oriental premium: luna llena, montañas con niebla, pagodas, cerezos lavanda, faroles cálidos, nubes, pétalos y destellos (`NightScene.astro`, fondo fijo). Modo claro = "amanecer lunar".
- Paleta: noche #22213d, indigo #343052, lavanda #a78bca, violeta #8054c7, malva #c49abf, luna #f8ebdd (+ farol #f2c38b). Alias antiguos rosa/violeta/mango/menta/cielo remapeados a esta paleta.
- Clases (en `@layer components`): `.text-gradient`, `.bg-brand`, `.soft-card`, `.spotlight`, `.jelly`, `.chip`, `.reveal`. Animaciones `animate-petal`, `animate-lantern`, `animate-twinkle`.
- Reglas de Katerin: los cambios de estilo son SOLO visuales (no tocar textos, fotos, enlaces ni lógica); los iconos de herramientas SIEMPRE visibles (monocromos forzados a `fg`, `/expo.svg` con `dark:invert`); sin palabras coreanas; el nombre nunca tapado.
- Rechazado (no repetir): editorial brusco (bordes/sombras negras), delicado/fino (serif finas), Bloom Pop exagerado (stickers arrastrables, cursor de pétalos, tipografía póster gigante).

## Estructura
```
src/
  data/site.ts        # SITE, MAILTO, EXPERIENCE — fuente única de datos personales
  data/skills.ts      # SKILLS por categoría + MARQUEE
  data/projects.ts    # PROJECTS (mobile|web, color; company/credit para proyectos de empresa)
  layouts/Layout.astro  # head, tema sin parpadeo, Cursor, observer reveal/split/draw
  pages/index.astro     # Hero → #sobre-mi (+Experience) → #stack → #proyectos → #contacto
  pages/components.astro # catálogo de componentes base
  components/ Hero, projects, AboutMe, Skills/SkillsItem, Experience, Contact, Header, Footer, Cursor,
              ThemeToggle, SectionContainer, TitleSection(eyebrow), Badge, SocialPill, LinkButton(variant)
public/  img.jpg (foto), favicon.svg, expo.svg, projects/*
```
Para añadir un proyecto o skill: editar solo `src/data/*`.

## Pendientes
- Proyectos IMEBU (Marketplace, Inventario): hechos EN EQUIPO en la empresa → nunca atribuir el 100% a Katerin; sin enlaces públicos.
- Confirmar fechas, cargo y stack de IMEBU en `EXPERIENCE` (`src/data/site.ts`).
- Sin `netlify.toml` (Netlify detecta Astro automáticamente).
