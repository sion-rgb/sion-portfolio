# Sion Ng — The Creative Workbench

A public Traditional Chinese portfolio combining Sion Ng's CV, commercial multimedia work and a curated index of public projects and releases, built with Three.js and Vite.

**Website:** https://sion-rgb.github.io/sion-portfolio/

## Experience

- Full-screen creative workbench with an original machined optical assembly, aperture blades, engraved dial, brushed metal and studio lighting.
- A continuous scroll journey from the four introductory scenes through commercial work, impact, creative process, experiments, portrait, career, contact and the closing ribbon. The same optical object travels between all chapters using one shared animation clock.
- A four-step creative process with scroll and manual controls: FRAME, DESIGN, MOVE and PLAY. Original perforated film, fanning design cards and sculpted code brackets float around the lens and respond to the selected step.
- A clickable constellation connects 17 projects to their expandable details, including Victoria Harbour Walk, Pixel Media Toolbox, Canto Suite, AI Content Publisher and Meilin Desktop Pet.
- The header theme picker offers Creative Workbench, Wabi-Sabi Garden (generated stone-and-moss skin, Poly Haven CC0 HDR lighting and water reflections), Bauhaus Industrial (a mechanical assembly with an exploded view), and the RAI Museum (a first-person guided exhibition). The selection persists in the browser. Link directly with `?theme=workbench`, `?theme=wabi`, `?theme=bauhaus` or `?theme=museum`.
- The RAI Museum (`?theme=museum`) is a continuous visitor-eye-level walk through eight exhibits. Start at the entrance to follow the rigged VRM guide along the gallery, through the arches and up to each original work. RAI gives Cantonese directions while walking and describes the work on arrival. Narration uses MiniMax's Crisp News Anchor voice, generated in Cantonese with Happy emotion; captions and real-time 3D mouth movement follow the new recordings. Drag or use the arrows to look around, use WASD or the touch pad at a stop, and press Home to face the guide. Escape exits the enlarged tour. Reduced motion moves directly to a stop. If WebGL or the avatar fails to load, the same walk plays as pre-rendered clips in portrait or landscape with Cantonese narration. Interactive movement is available in live 3D. Use the transcript control to read the full text.
- RAI.vrm is credited to SION. The rights holder authorised this portfolio to serve the original file publicly. The VRM metadata and original file are preserved. The after-hours gallery uses generated harbour scenery, stone and wood textures with Three.js geometry, gallery lighting and floor reflections. RAI's outfit and accessories are rendered at runtime. The recorded clips and stills are captured from that scene.
- Animated CSS/SVG depth layers preserve the scroll story and interaction when WebGL is unavailable or its context is lost. GPU environment maps rebuild when the context returns.
- A pinned film reel of four real commercial case studies, with scroll-driven transitions, floating photographs, manual navigation and accessible native dialogs.
- Three pinned experiment screens show Sakura Walk, Victoria Harbour Walk and PicoPals, followed by an expandable index of 17 projects with category filters.
- Historical CV figures count up once, the portrait opens through an aperture, a career line follows reading position, and kinetic contact typography leads into a running closing ribbon.
- Original CV and visual portfolio PDF downloads.
- A fixed full-page pause control, responsive layouts and reduced-motion support. Reduced motion presents every commercial work and intro chapter in normal reading order. Paused and reduced-motion modes keep newly opened project details visible. Rendering stops while the document is hidden; offscreen decorative CSS loops pause.

## Develop

Node.js 24 is recommended. Versions are pinned in `package-lock.json`.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

Local URLs use `/sion-portfolio/`, matching the GitHub Pages deployment base path. If the repository is renamed or deployed elsewhere, update `vite.config.js`, canonical/OG URLs, `robots.txt` and `sitemap.xml`.

## Content and attribution

The portfolio draws on the following sources:

- `Sion_Ng_Premium_Executive_CV.pdf`: experience, education, contact information and reported YouTube metrics.
- User-provided Visual Portfolio PDF: portrait, commercial work images and role descriptions.
- Public `sion-rgb` GitHub READMEs: project summaries and repository screenshots, including the recently added Tidal Odyssey and Roadster / Rocket Lab.
- Public Auralis Android README and preview release, and Auralis Windows 1.0 binary release: features and download links. Windows application source is not yet included in the public release.
- Meilin Desktop Pet repository: project description and original animated image.
- Owner-provided Sakura Walk and Victoria Harbour Walk screenshots appear in both the project showcase and the RAI Museum. Victoria Harbour Walk currently offers a Cantonese transcript.

The PDF documents and portfolio photographs were supplied by the portfolio owner for publication. Brand names and third-party materials belong to their respective owners. `public/sources.json` records image sources and repository URLs.

YouTube metrics are the CV's historical maintenance-period figures, not live analytics. Project summaries describe public READMEs, releases and owner-provided summaries; they do not imply every device or third-party site was revalidated. Auralis links to its Android preview and Windows 1.0 binary; Windows application source has not yet been published. Pixel Media Toolbox, Canto Suite and AI Content Publisher have public GitHub repositories and releases. A GitHub release is not a claim of Microsoft Store availability.

Update project data in `src/data.js`, the page copy in `index.html`, and theme styles in `src/wabi.css` and `src/bauhaus.css`. `src/story.js` owns interaction and scroll state; `src/scene.js` shares one renderer across themes. `src/bauhaus-scene.js` builds the industrial assembly from geometry; its SVG fallback in `index.html` supports the same assembly control. The Wabi material skin and CC0 HDRI are in `public/assets/` and attributed in `public/sources.json`. `src/embellishments.js` adds the creative process and constellation. This is a curated snapshot; no authenticated GitHub API runs in visitors' browsers. Google Fonts is optional; system fonts are the fallback.

The immersive scroll narrative, tactile workshop direction and oversized typography were inspired by [Oryzo by Lusion](https://oryzo.ai/). Its assets, models and source code were not used. The lens, film, design cards and code brackets are original portfolio metaphors, not real products or application screenshots.

## Verification

The 7 November Bauhaus edition passed 34 browser assertions across six viewport sizes from 320×568 to 1440×900. Checks cover layout, assembly and pause via rendered pixels, theme switching and persistence, Wabi HDR loading, original pinned gallery behavior, project tabs, process controls, a commercial case dialog, reduced motion, and the illustrated fallback after a simulated WebGL context-loss event.

The 21 October layout correction passed 72 browser checks at 1440×900, 1366×650, 1024×768, 768×1024, 390×844, 320×568 and 844×390. These cover Wabi hero separation, flow-based process layout, page overflow, all three featured-project layouts, commercial dialogs, manual process selection, theme switching and reduced-motion reloads. Wabi uses normal document flow for its galleries and process, with every displayed case interactive; the original theme keeps its pinned scroll narrative. No physical-device performance claim is made.

The expanded-motion release was checked on 8 October 2026 in Chromium (Edge) at 1440×1000, 1366×768, 1280×600, 768×1024, 390×844 and 320×568. Its 85-check regression covers continuous rendered motion in every chapter after the intro, scrolling and manual gallery navigation, portrait aperture, career progress, real pointer/keyboard rotation, paused pixels, commercial dialogs, filters, unobstructed narrow-screen actions, reduced motion and two GPU loss/restoration cycles. A further 46 checks covered the four process steps, all 12 constellation links then listed, filtering recovery, layout, render budget and runtime errors. The 21 October update lists 15 works: 12 publicly linked entries and three Store drafts without external links. The Wabi-Sabi theme was checked in Chromium with a live WebGL renderer and loaded HDRI; these viewport checks do not certify performance on physical phones or revalidate the linked applications.

Measured scene budget with all new props visible: 39 draw calls, 58,912 triangles, 20 geometries, six textures; DPR caps are 1.65 on desktop and 1.5 on narrower screens. No post-processing chain or shadow-map pass is used. The original PDF hashes remain unchanged.

## Deployment

GitHub Actions checks content, builds Vite and deploys the output to GitHub Pages. The workflow grants Pages write and OIDC permissions only to the deploy job. No API keys, account credentials or analytics trackers are required or included.

Source: `.github/workflows/deploy.yml`. The repository must have GitHub Pages configured to use **GitHub Actions**.

## Rights

Portfolio content, original visual identity and code © 2026 Sion Ng. No additional reuse licence is granted by publication. Open-source dependencies retain their upstream licences (Three.js and Vite: MIT). Public project screenshots retain their original project and third-party attribution.
