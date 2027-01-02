import { museumMediaRevision, museumStops } from './museum-stops.js';
import { icon } from './museum-icons.js';
import { createFilm } from './museum-film.js';
import { projectById } from './data.js';
import { anchorPath, projectPath } from './routes.js';
import walkLines from './museum-walk-lines.json';
import cues from './museum-cues.json';

const assets = import.meta.env.BASE_URL + 'assets/';
const number = (i) => String(i + 1).padStart(2, '0');

export function initMuseum() {
  const exhibit = document.querySelector('.museum-exhibition');
  const find = (key) => exhibit.querySelector('[data-museum="' + key + '"]');
  const view = find('view'),
    select = find('index'),
    listen = find('listen'),
    prev = find('prev'),
    next = find('next');
  const expand = find('immersive'),
    sound = find('sound'),
    transcript = find('transcript');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const audio = new Audio();
  audio.preload = 'none';
  audio.lang = 'yue-Hant-HK';
  let scene,
    request,
    active = false,
    current = 0,
    mode = 'loading',
    continuous = false,
    paused = false;
  let format = 'live',
    film;
  const place = document.createComment('museum-exhibition');
  exhibit.before(place);
  const theatre = document.createElement('dialog');
  theatre.className = 'museum-theatre';
  theatre.setAttribute('aria-label', 'RAI 第一身博物館導賞');
  place.after(theatre);

  function symbol(button, graphic, label) {
    button.innerHTML = icon(graphic);
    button.setAttribute('aria-label', label);
    button.title = label;
  }
  symbol(expand, 'expand', '放大展館');
  symbol(sound, 'audio', '靜音');
  symbol(find('steps'), 'walk', '自由步行');
  symbol(find('centre'), 'focus', '望返 RAI');
  symbol(find('dismiss'), 'close', '關閉導賞詞');
  symbol(prev, 'prev', '上一展區');
  symbol(next, 'next', '下一展區');

  function enlarge() {
    if (theatre.open) return;
    theatre.append(exhibit);
    theatre.showModal();
    document.body.classList.add('museum-open');
    symbol(expand, 'close', '返回作品集');
    expand.setAttribute('aria-expanded', 'true');
    view.focus({ preventScroll: true });
  }
  function leave() {
    if (!theatre.open) return;
    theatre.close();
    place.after(exhibit);
    document.body.classList.remove('museum-open');
    symbol(expand, 'expand', '放大展館');
    expand.setAttribute('aria-expanded', 'false');
    stop();
    expand.focus({ preventScroll: true });
  }
  function read(show) {
    transcript.hidden = !show;
    find('read').setAttribute('aria-expanded', String(show));
    if (show) find('dismiss').focus({ preventScroll: true });
  }
  find('skip').addEventListener('click', () => {
    if (theatre.open) leave();
    else stop();
  });
  expand.addEventListener('click', () => (theatre.open ? leave() : enlarge()));
  theatre.addEventListener('cancel', (event) => {
    event.preventDefault();
    if (!transcript.hidden) read(false);
    else leave();
  });
  find('read').addEventListener('click', () => read(transcript.hidden));
  find('dismiss').addEventListener('click', () => {
    read(false);
    find('read').focus();
  });
  sound.addEventListener('click', () => {
    audio.muted = !audio.muted;
    sound.setAttribute('aria-pressed', String(audio.muted));
    symbol(sound, audio.muted ? 'silent' : 'audio', audio.muted ? '開啟聲音' : '靜音');
  });
  const shortcuts = museumStops.map((s, i) => {
    select.add(new Option(number(i) + '　' + s.title, i));
    const button = document.createElement('button');
    button.type = 'button';
    const mark = '<svg class="waypoint" viewBox="0 0 34 18" aria-hidden="true"><path d="M0 9h10m14 0h10" stroke="currentColor"/><path d="M17 2l7 7-7 7-7-7z" fill="none" stroke="currentColor"/><circle cx="17" cy="9" r="2" fill="currentColor"/></svg>';
    button.innerHTML = mark + '<i>' + number(i) + '</i><span>' + s.short + '</span>';
    button.setAttribute('aria-label', '前往第' + (i + 1) + '站　' + s.title);
    button.title = s.title;
    button.addEventListener('click', () => {
      enlarge();
      go(i);
    });
    find('route').append(button);
    return button;
  });
  function status(message) {
    find('status').textContent = message;
  }
  function controls() {
    const loading = mode === 'loading',
      intro = mode === 'entrance' || loading,
      walking = mode === 'walking';
    const playing = walking ? !paused : !audio.paused;
    listen.disabled = select.disabled = loading;
    prev.disabled = intro || current === 0;
    next.disabled = loading;
    next.hidden = prev.hidden = intro;
    const label = loading
      ? '準備展館中…'
      : intro
        ? '跟 RAI 入館'
        : walking
          ? paused
            ? '繼續跟隨'
            : '停步'
          : playing
            ? '暫停導賞'
            : audio.ended
              ? '重聽導賞'
              : '聽廣東話導賞';
    listen.setAttribute('aria-label', label);
    listen.setAttribute('aria-pressed', String(!intro && playing));
    listen.innerHTML = '<span>' + label + '</span>' + icon(intro ? 'enter' : playing ? 'pause' : 'play');
    symbol(next, 'next', current === museumStops.length - 1 ? '返回第一站' : '下一展區');
    exhibit.dataset.mode = mode;
    exhibit.dataset.format = format;
    if (walking) find('pad').open = false;
    shortcuts.forEach((button, i) => {
      button.disabled = loading;
      if (!intro && i === current) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    find('format').textContent =
      format === 'live'
        ? '即時 3D　·　拖曳環顧'
        : format === 'film' && !reduced.matches
          ? '錄影導賞　·　3D 片段'
          : '圖文導賞';
    view.setAttribute(
      'aria-label',
      format === 'live' ? '拖曳或用方向鍵環顧，停站時用 WASD 步行，Home 鍵望返 RAI。' : 'RAI 博物館導賞'
    );
  }
  function content(i) {
    const stop = museumStops[i];
    find('page').textContent = number(i) + ' / ' + number(museumStops.length - 1);
    find('title').textContent = stop.title;
    find('en').textContent = stop.subtitle ?? stop.english;
    find('caption').textContent = stop.caption;
    find('credit').textContent = stop.credit;
    find('full').textContent = stop.words;
    const link = find('link');
    const detailPath = stop.project ? projectPath(projectById(stop.project)) : anchorPath(stop.target);
    link.href = stop.url ?? detailPath;
    link.target = stop.url ? '_blank' : '_self';
    link.rel = stop.url ? 'noopener' : '';
    link.innerHTML = stop.link + icon('arrow');
    if (format === 'still') {
      find('image').src =
        assets +
        'museum/' +
        (matchMedia('(orientation:portrait)').matches ? 'mobile-' : '') +
        'still-' +
        i +
        '.webp?v=' + museumMediaRevision;
      find('image').alt = stop.caption;
    }
  }
  function subtitle(time) {
    const points = cues[current];
    const line = points.findLastIndex(([, ms]) => ms <= time * 1000);
    const phrase = museumStops[current].words.slice(points[line][0], points[line + 1]?.[0]);
    if (find('words').textContent !== phrase) find('words').textContent = phrase;
  }
  function silence() {
    continuous = false;
    audio.pause();
    if (mode !== 'entrance') film?.setPlaying(false);
    controls();
  }
  function play() {
    continuous = true;
    audio.play().catch((error) => {
      if (error.name === 'AbortError') return;
      silence();
      find('notice').textContent = '撳播放鍵可重試，或打開導賞全文。';
    });
  }
  function arrive(i) {
    if (i !== current) return;
    mode = 'exhibit';
    paused = false;
    content(i);
    audio.src = assets + 'museum/stop-' + i + '.mp3?v=' + museumMediaRevision;
    if (format === 'film') film.show('room', i);
    status('已抵達　' + museumStops[i].title);
    exhibit.style.setProperty('--spoken', '0');
    subtitle(0);
    controls();
    if (continuous && active) play();
    else film?.setPlaying(false);
  }
  function go(i, withVoice = true) {
    if (mode === 'loading') return;
    current = i;
    select.value = String(i);
    continuous = withVoice;
    paused = false;
    audio.pause();
    read(false);
    find('notice').textContent = '';
    mode = 'walking';
    content(i);
    controls();
    status('正前往　' + museumStops[i].title);
    find('words').textContent = walkLines[i].words;
    if (format === 'still' || (format === 'film' && reduced.matches)) {
      arrive(i);
      return;
    }
    const playWalk = withVoice && !reduced.matches;
    if (playWalk) {
      audio.src = assets + 'museum/walk-' + i + '.mp3?v=' + museumMediaRevision;
      audio.play().catch(() => {});
    }
    if (format === 'film') film.show('route', i);
    else {
      scene.setPaused(false);
      scene.travel(i, playWalk ? walkLines[i].mouth.length / 16 : 0);
    }
  }
  function pauseWalk() {
    paused = !paused;
    if (format === 'film') film.setPlaying(!paused);
    else scene?.setPaused(paused);
    if (paused) audio.pause();
    else if (continuous && !audio.ended && audio.currentSrc.includes('/walk-'))
      audio.play().catch(() => {});
    status((paused ? '已停步　' : '正前往　') + museumStops[current].title);
    controls();
  }
  function stop() {
    if (mode === 'walking' && !paused) pauseWalk();
    else if (mode === 'exhibit') silence();
  }
  function entrance() {
    mode = 'entrance';
    status('RAI 正在入口等你');
    find('notice').textContent = '';
    controls();
  }
  function restored() {
    film?.setActive(false);
    format = 'live';
    find('notice').textContent = '';
    if (mode === 'walking' || mode === 'exhibit') go(current, continuous && active);
    else entrance();
  }
  function unavailable() {
    if (format !== 'live') return;
    format = 'film';
    const continuePlay = continuous && !paused;
    if (!film)
      film = createFilm(find('film'), arrive, () => {
        if (format !== 'film') return;
        format = 'still';
        film.setActive(false);
        if (mode === 'walking') arrive(current);
        else {
          content(current);
          controls();
        }
      });
    film.setActive(active);
    if (mode === 'walking' || mode === 'exhibit') {
      continuous = continuePlay;
      arrive(current);
    } else {
      film.show('foyer', 0);
      entrance();
    }
  }
  function activate(on) {
    if (!on && !active) return;
    active = on;
    if (!on) {
      leave();
      stop();
      scene?.setActive(false);
      film?.setActive(false);
      return;
    }
    if (request) {
      scene?.setActive(true);
      film?.setActive(format === 'film');
      return;
    }
    controls();
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2', {
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });
    if (!context) {
      request = Promise.resolve();
      unavailable();
      return;
    }
    const loading = (text) => {
      find('listen').querySelector('span').textContent = text;
    };
    request = import('./museum-scene.js')
      .then(async ({ createMuseumScene }) => {
        scene = await createMuseumScene(view, audio, arrive, loading, unavailable, restored, context);
        scene.setActive(active);
        entrance();
      })
      .catch((error) => {
        console.warn('Museum scene unavailable', error);
        unavailable();
      });
  }
  reduced.addEventListener('change', controls);
  listen.addEventListener('click', () => {
    if (mode === 'entrance') {
      enlarge();
      go(0);
    } else if (mode === 'walking') pauseWalk();
    else if (audio.paused) play();
    else silence();
  });
  select.addEventListener('change', () => {
    enlarge();
    go(Number(select.value));
  });
  prev.addEventListener('click', () => go(Math.max(0, current - 1)));
  next.addEventListener('click', () => go((current + 1) % museumStops.length));
  find('centre').addEventListener('click', () => scene?.recenter());
  for (const button of exhibit.querySelectorAll('[data-stride]')) {
    button.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      button.setPointerCapture(e.pointerId);
      scene?.stride(button.dataset.stride, true);
    });
    button.addEventListener('lostpointercapture', () => scene?.stride(button.dataset.stride, false));
    button.addEventListener('click', (e) => {
      if (e.detail === 0) scene?.nudge(button.dataset.stride);
    });
  }
  audio.addEventListener('playing', () => {
    if (mode === 'exhibit' && format === 'film') film.setPlaying(true);
    controls();
  });
  audio.addEventListener('timeupdate', () => {
    if (mode !== 'exhibit' || !audio.currentSrc.includes('/stop-')) return;
    subtitle(audio.currentTime);
    if (format === 'film') film.follow(audio.currentTime);
    exhibit.style.setProperty('--spoken', String(audio.currentTime / audio.duration || 0));
  });
  audio.addEventListener('pause', controls);
  audio.addEventListener('ended', () => {
    if (mode !== 'exhibit') return;
    if (active && continuous && current < museumStops.length - 1) go(current + 1);
    else silence();
  });
  audio.addEventListener('error', () => {
    if (mode === 'walking') return;
    silence();
    find('notice').textContent = '未能載入旁白，可以閱讀導賞全文。';
  });
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && active) stop();
  }).observe(exhibit);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });
  window.addEventListener('pagehide', stop);
  find('link').addEventListener('click', () => {
    leave();
    stop();
  });
  return activate;
}
