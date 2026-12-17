// Recorded with the same camera, rig, speech timeline and walking paths as the
// WebGL tour. Load one muted clip at a time. Both players share the narration.
import { museumMediaRevision } from './museum-stops.js';
const root = import.meta.env.BASE_URL + 'assets/museum/';

export function createFilm(video, onArrival, onError) {
  let scene = '',
    station = 0,
    running = false,
    visible = true,
    active = false;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const portrait = matchMedia('(max-aspect-ratio: 1/1)');
  video.muted = true;
  function loadClip(time = 0) {
    const prefix = portrait.matches ? 'mobile-' : '';
    const clip = scene === 'foyer' ? 'foyer' : scene + '-' + station;
    const poster =
      scene === 'foyer' || (scene === 'route' && !station)
        ? 'foyer'
        : 'still-' + (scene === 'route' ? station - 1 : station);
    video.poster = root + prefix + poster + '.webp';
    video.src = root + prefix + clip + '.mp4' + (scene === 'foyer' ? '' : '?v=' + museumMediaRevision);
    if (time > 0) video.currentTime = time;
    sync();
  }
  function sync() {
    if (!active || !visible || document.hidden || !running || reduced.matches) {
      video.pause();
      return;
    }
    if (video.paused && !video.ended) {
      video.play().catch((error) => {
        if (error.name !== 'AbortError' && active && running) onError();
      });
    }
  }
  function show(name, i) {
    station = i;
    scene = name;
    video.loop = name === 'foyer';
    running = true;
    loadClip();
  }
  video.addEventListener('ended', () => {
    if (scene === 'route' && active && running) onArrival(station);
  });
  video.addEventListener('error', () => {
    if (active && scene) onError();
  });
  portrait.addEventListener('change', () => {
    if (scene) loadClip(video.currentTime);
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches && scene === 'route') onArrival(station);
    else sync();
  });
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(video);
  return {
    show,
    follow(time) {
      if (
        scene === 'room' &&
        !reduced.matches &&
        video.readyState >= 2 &&
        Math.abs(video.currentTime - time) > 0.32
      )
        video.currentTime = time;
    },
    setPlaying(value) {
      running = value;
      if (running && video.ended) video.currentTime = 0;
      sync();
    },
    setActive(value) {
      active = value;
      sync();
    }
  };
}
