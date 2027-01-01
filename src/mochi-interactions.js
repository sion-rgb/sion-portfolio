export function initMochi(base) {
  const steps = [...document.querySelectorAll('[data-mochi-step]')];
  const description = document.querySelector('#mochi-step-description');
  const setStep = (index) => {
    steps.forEach((button,i) => button.setAttribute('aria-pressed',String(i === index)));
    description.textContent = steps[index].dataset.description;
  };
  steps.forEach((button,index) => button.addEventListener('click',() => setStep(index)));

  const play = document.querySelector('[data-video]');
  play.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + play.dataset.video + '?autoplay=1&playsinline=1';
    frame.title = 'Mochi Stage 雙主持實測';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    play.closest('[data-video-container]').replaceChildren(frame);
    frame.focus();
  }, {once:true});

  const viewer = document.querySelector('[data-miniature]');
  const host = viewer.querySelector('.miniature-canvas');
  const toggle = document.querySelector('[data-miniature-toggle]');
  const angle = document.querySelector('[data-miniature-angle]');
  const status = document.querySelector('[data-miniature-status]');
  let model;

  function close(message = '') {
    model?.dispose();
    model = null;
    host.replaceChildren();
    viewer.classList.remove('is-live');
    toggle.setAttribute('aria-expanded','false');
    toggle.textContent = '旋轉 3D 展品';
    angle.hidden = true;
    status.textContent = message;
  }

  toggle.addEventListener('click',async () => {
    if (model) {
      close();
      return;
    }
    toggle.disabled = true;
    status.textContent = '載入展品中…';
    try {
      const { createStageViewer } = await import('./mochi-viewer.js');
      model = await createStageViewer(host,base + 'assets/mochi/stage.glb',() => close('3D 已停止，現顯示靜態展品。'));
      viewer.classList.add('is-live');
      toggle.setAttribute('aria-expanded','true');
      toggle.textContent = '返回展品靜圖';
      angle.hidden = false;
      status.textContent = '拖曳或用方向鍵旋轉展品。';
    } catch {
      close('此瀏覽器暫未能顯示 3D，現顯示靜態展品。');
    } finally {
      toggle.disabled = false;
    }
  });
  angle.addEventListener('click',() => model?.rotate());
}
