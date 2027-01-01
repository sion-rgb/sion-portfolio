# Sion Ng — Digital Marketing, Multimedia & AI Solutions

Sion Portfolio 2027 is a Hong Kong Chinese-first portfolio built with Vite and Three.js. The Creative Workbench brings together digital growth, multimedia production and AI-assisted development.

[Public portfolio](https://sion-rgb.github.io/sion-portfolio/) · [Mochi Stage case study](https://sion-rgb.github.io/sion-portfolio/#mochi) · [RAI Museum](https://sion-rgb.github.io/sion-portfolio/?theme=museum)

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

The Mochi Stage and Union index entries go straight to their case studies. Open the Experiment Lab for the project constellation and design notes.

- The homepage links directly to work, the approved CV PDF and contact. The workbench retains the original optics, creative process, work reel and experiment lab. Wabi-Sabi retains the HDR-lit garden and water reflections. Bauhaus retains the industrial assembly and exploded view.
- Mochi Stage 3.0.4 is in development. The [1 January 2027 public demo](https://youtu.be/7AokYQL1gW0) accompanies evidence from the 3.0.4 changelog, acceptance report and product guide. Each production claim identifies the version tested. Software distribution is pending.
- Victoria Harbour Walk links to the public V5 experience. Public repository links identify the version and status each project provides.
- Union Design HK figures are historical YouTube channel-maintenance-period figures from the supplied executive CV: 2.7M views, 86.2K watch hours and +40.4K subscribers. The CV gives no exact reporting dates. [Source manifest](public/sources.json)

## Themes and accessibility

Use the header theme picker or `?theme=workbench`, `?theme=wabi`, `?theme=bauhaus` or `?theme=museum`.

The first-person RAI Museum has nine stops. Mochi Stage is stop eight. It includes a framed real product image and the original BOB miniature. Its new Cantonese clips use Microsoft Tracy. The other stops retain their MiniMax Crisp News Anchor recordings. The catalogue, playback controls, transcripts and skip link give direct access to the collection. Portrait and landscape films, stills and a reduced-motion path cover WebGL fallback. The original RAI VRM is publicly served with the owner’s permission.

The homepage loads the 3D assets when their section or control is reached. The YouTube iframe initializes on click. The Mochi model has keyboard rotation and a static preview. The museum loads the stage as the visitor approaches and culls it at a distance.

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

`npm run check` verifies the inventory, linked features, local images and nine-stop media mappings. See [CHANGELOG](CHANGELOG.md) for the 2027 changes. The case study records the scope of the product’s own validation.

Portfolio visual identity and original exhibit assets © 2027 Sion Ng. Third-party assets retain the credits and licences recorded in the source manifest. Three.js and Vite retain their upstream licences.
