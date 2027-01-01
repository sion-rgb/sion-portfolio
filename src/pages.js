// Keep old published URLs working; their content now lives at in-page anchors.
import { anchorPath, pageAnchors } from './routes.js';
const current = new URL(location.href);
const page = document.body.dataset.page;
const next = new URL(import.meta.env.BASE_URL, location.origin);
next.search = current.search;
next.hash = anchorPath(current.hash.slice(1)) ?? pageAnchors[page] ?? '#landing';
location.replace(next);
