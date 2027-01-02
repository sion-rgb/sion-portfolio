# Sion Ng — Digital Marketing, Multimedia & AI Solutions

Sion Portfolio 2027 is a Hong Kong Chinese-first portfolio built with Vite and Three.js. The Creative Workbench brings together digital growth, multimedia production and AI-assisted development.

[Public portfolio](https://sion-rgb.github.io/sion-portfolio/) · [Works](https://sion-rgb.github.io/sion-portfolio/#projects) · [Mochi Stage case study](https://sion-rgb.github.io/sion-portfolio/#mochi) · [RAI Museum](https://sion-rgb.github.io/sion-portfolio/?theme=museum#home)

## Preview

Use Node.js 24 and the pinned dependencies.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

Open `/sion-portfolio/` on the Vite port shown in the terminal. Production and local URLs share this base path. GitHub Pages builds through `.github/workflows/deploy.yml`.

## Content

The index contains 24 works across Digital Growth, Creative Production and AI & Interactive Solutions. `src/data.js` contains the project inventory, career history and featured references. `src/portfolio-profile.js` holds the brand copy, historical metrics and Mochi evidence. Vite uses `src/portfolio-content.js` to prerender the case study, project index, career and metadata. Filtering, playback and WebGL enhance that HTML.

The homepage has a positioning statement, the latest CV-listed role, four featured results and links to the CV and contact details. The one-page works index lists every project once. Mochi Stage and Union link to their inline case studies; the other entries open in the index. The same page holds the biography, specialisms, work history, education, CV download and source credits.

- The workbench is an inline exhibition. Its unified exhibit area combines the image reel, constellation and exhibit previews, with links to each project's detailed entry. Wabi-Sabi retains the HDR-lit garden and water reflections. Bauhaus retains the industrial assembly and exploded view.
- Mochi Stage 3.0.4 is in development. The [1 January 2027 public demo](https://youtu.be/7AokYQL1gW0) accompanies evidence from the 3.0.4 changelog, acceptance report and product guide. Each production claim identifies the version tested. Software distribution is pending.
- Victoria Harbour Walk links to the public V5 experience. Public repository links identify the version and status each project provides.
- Union Design HK figures are historical YouTube channel-maintenance-period figures from the supplied executive CV: 2.7M views, 86.2K watch hours and +40.4K subscribers. The CV gives no exact reporting dates. [Source manifest](public/sources.json)

## Themes and accessibility

On `/sion-portfolio/`, use the header theme picker or `?theme=workbench`, `?theme=wabi`, `?theme=bauhaus` or `?theme=museum`. Creative Workbench is the default. Theme selection preserves in-page links. Older page URLs redirect to the equivalent section, preserving the selected theme.

The first-person RAI Museum has nine stops. Stop eight displays Mochi Stage's real product image and original BOB miniature. The Cantonese walking prompts and narration use MiniMax Crisp News Anchor with the Happy emotion. The Mochi stop uses fresh recordings for its short script, with three timed captions, mouth cues and matching portrait and landscape films. The catalogue, full transcripts and skip link give direct access to the collection. Stills cover reduced motion and further WebGL fallback. The original RAI VRM is publicly served with the owner’s permission.

The first 3D assets load when visitors enter the workbench or start a model viewer. The YouTube iframe initializes on click inside the Mochi case. The Mochi model has keyboard rotation and a static preview. The museum loads the stage as the visitor approaches and culls it at a distance.

## Four-theme collection

The single page shares the same four featured entries and all 24 project records. Search matches the title, description, version, ID and tags alongside the category filter. Opening a hidden project by anchor clears an incompatible filter. The portrait engravings and Pixel illustration are editable SVG artwork.

| Exhibition | Model source | Interaction |
| --- | --- | --- |
| Creative Workbench | [Optical collar, print light box and fader bank](design/collection/workbench.pipe) | Drag, arrow keys and lens separation |
| Wabi-Sabi | [Stone lantern and cedar jetty](design/collection/wabi.pipe) | Pause the reflecting pool or follow the two walking projects |
| Bauhaus | [Focusing assembly](design/collection/bauhaus.pipe) | Separate the lens cell, wheel, lock and yoke, even when paused |
| RAI | [Display cabinet](design/collection/museum.pipe) | Nine narrated stops and a wider cabinet for the original Mochi model |

Use BOB 1.3.3 to rebuild all five GLBs with named parts and PBR materials. Pass a local directory to save both camera views and the inspection report.

```sh
node scripts/build-collection.mjs ../collection-review
```

[Production assets and SVG sources](public/assets/collection/) · [Three.js garden](src/garden.js) · [Asset credits](public/sources.json). The garden samples a WebP derivative of the original stone texture. Both posters come from the running scene. The museum uses the existing MP3s and caption and mouth data alongside 38 new silent clips and 20 posters, including the foyer. Detailed cabinets switch to simple proxies beyond seven metres along the gallery.

## Editable exhibit assets

- [BOB stage source](design/mochi/stage.pipe) and [optimized GLB](public/assets/mochi/stage.glb). BOB 1.3.3 merges the 46 named solid parts into one mesh and one material.
- [Stage preview](public/assets/mochi/mochi-stage.webp) and [alternate angle](public/assets/mochi/mochi-stage-side.webp).
- [Signal SVG](public/assets/mochi/signal.svg), [architecture SVG](public/assets/mochi/architecture.svg) and [editable icons](public/assets/mochi/icons.svg).

```sh
bob eval design/mochi/stage.pipe
bob eval --merge --out public/assets/mochi/stage.glb design/mochi/stage.pipe
bob inspect public/assets/mochi/stage.glb
```

## Validation and rights

`npm run check` verifies the inventory, routes, local images and nine-stop media mappings. See [CHANGELOG](CHANGELOG.md) for the 2027 changes. The case study records the scope of the product’s own validation.

Portfolio visual identity and original exhibit assets © 2027 Sion Ng. Third-party assets retain the credits and licences recorded in the source manifest. Three.js and Vite retain their upstream licences.
