const paths = {
  enter: 'M3 12h18m-7-7 7 7-7 7',
  next: 'M7 5l7 7-7 7M18 5v14',
  prev: 'M17 5l-7 7 7 7M6 5v14',
  audio: 'M3 9h4l5-4v14l-5-4H3z M16 8.5a5 5 0 0 1 0 7M18.8 5.6a9 9 0 0 1 0 12.8',
  silent: 'M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6',
  play: 'M7 4l12 8-12 8z',
  pause: 'M8 5v14M16 5v14',
  expand: 'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
  close: 'M5 5l14 14M5 19 19 5',
  focus:
    'M12 2v4m0 12v4M2 12h4m12 0h4M12 4a8 8 0 1 1 0 16 8 8 0 1 1 0-16M12 11a1 1 0 1 1 0 2 1 1 0 0 1 0-2',
  walk: 'M14 4a1.6 1.6 0 1 1 0-3.2A1.6 1.6 0 1 1 14 4M6 12l1-4 5-2 3 4 4 1M12 6l-2 8 5 2 2 6m-7-8-2 5-4 2',
  arrow: 'M5 19 19 5M6 5h13v13'
};

export function icon(name) {
  return `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}
