import {projects} from './data.js';
import {projectPath} from './routes.js';

const clamp=(v,min=0,max=1)=>Math.min(max,Math.max(min,v));
const escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const steps=[
  {word:'FRAME',title:'構圖',copy:'沿三分線安排主體，中央對焦框標出光軸。',symbol:'◎'},
  {word:'DESIGN',title:'配色',copy:'以暖橙、深綠、金屬與低飽和色調建立層次。',symbol:'✳'},
  {word:'MOVE',title:'動態',copy:'沿光軸拆開鏡筒、鏡片及光圈，了解構件之間的關係。',symbol:'↗'},
  {word:'PLAY',title:'互動',copy:'左右拖曳圖中的光圈，或用方向鍵旋轉光圈葉片。',symbol:'⌘'}
];

export function initEmbellishments({world,schedule}){
  const process=document.createElement('section');process.id='process';process.className='process-section';process.setAttribute('aria-labelledby','process-title');
  const blades=Array.from({length:9},(_,i)=>'<path d="M 250 106 C 335 105 394 177 396 247 L 296 202 Q 220 217 250 106Z" fill="'+(i%2?'#54675d':'#334d43')+'" stroke="#b2c2a6" stroke-opacity=".42" transform="rotate('+i*40+' 250 250)"/>').join('');
  const ticks=Array.from({length:40},(_,i)=>'<line x1="250" y1="49" x2="250" y2="'+(i%5?59:67)+'" stroke="#d9dac9" stroke-opacity=".65" transform="rotate('+i*9+' 250 250)"/>').join('');
  process.innerHTML=`<div class="process-sticky section-shell">
    <div class="process-heading"><p class="eyebrow" lang="en">CREATIVE OPTICS / 01–04</p><h2 id="process-title">光學互動</h2><p>選擇步驟，探索光學與創作。</p></div>
    <div class="process-caption" aria-live="polite"><h3></h3><p></p></div>
    <figure class="optical-visual" tabindex="0" role="group" aria-label="光學示意圖，選擇互動後可拖曳或使用方向鍵">
      <svg viewBox="0 0 660 440" role="img" aria-label="鏡頭、光圈、色卡與鏡片拆解示意">
        <defs>
          <radialGradient id="optic-glass"><stop stop-color="#071a18"/><stop offset=".45" stop-color="#22564d"/><stop offset=".75" stop-color="#233845"/><stop offset="1" stop-color="#071412"/></radialGradient>
          <linearGradient id="optic-shell" x2="1" y2="1"><stop stop-color="#767d73"/><stop offset=".25" stop-color="#2c3835"/><stop offset=".75" stop-color="#14201d"/><stop offset="1" stop-color="#708074"/></linearGradient>
          <pattern id="optic-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="currentColor" opacity=".13"/></pattern>
          <g id="optic-lens"><circle cx="250" cy="250" r="209" fill="#0c1816" stroke="#9da89a" stroke-width="2"/><circle cx="250" cy="250" r="196" fill="url(#optic-shell)" stroke="#2d4238" stroke-width="12"/><circle cx="250" cy="250" r="175" fill="#0d211c" stroke="#746f56" stroke-width="2"/><circle cx="250" cy="250" r="153" fill="url(#optic-glass)" stroke="#829889" stroke-width="3"/><g class="optic-iris">${blades}</g><circle cx="250" cy="250" r="53" fill="#071513" stroke="#60796d" stroke-width="3"/><ellipse cx="208" cy="185" rx="56" ry="15" transform="rotate(-42 208 185)" fill="#daebda" opacity=".24"/><g>${ticks}</g></g>
        </defs>
        <rect x="0" y="0" width="660" height="440" rx="6" fill="url(#optic-grid)"/>
        <path d="M330 28V407M28 220H632" stroke="currentColor" opacity=".2" stroke-dasharray="4 7"/>
        <g class="optic-frame"><use href="#optic-lens" transform="translate(145 34) scale(.74)"/><path stroke="currentColor" stroke-width="1.5" opacity=".57" stroke-dasharray="5 5" d="M258 48v344m144 0V48M114 163h432M114 277h432"/><rect x="114" y="48" width="432" height="344" rx="4" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="1.5"/><path d="M114 90V48H156M504 48H546V90M114 350V392H156M504 392H546V350" fill="none" stroke="var(--optic-accent)" stroke-width="5"/><circle cx="330" cy="220" r="14" fill="none" stroke="var(--optic-accent)" stroke-width="2"/></g>
        <g class="optic-design"><use href="#optic-lens" transform="translate(44 53) scale(.66)"/><g transform="translate(432 76)"><rect width="126" height="65" rx="3" fill="#182d25" stroke="currentColor"/><rect y="76" width="126" height="65" rx="3" fill="#e56e3d"/><rect y="152" width="126" height="65" rx="3" fill="#c8bca1"/><rect y="228" width="126" height="65" rx="3" fill="#778c80"/><path d="M0 308h126" stroke="currentColor" opacity=".5"/></g></g>
        <g class="optic-move"><path d="M36 220H626" fill="none" stroke="var(--optic-accent)" stroke-width="2" stroke-dasharray="7 8"/><g fill="url(#optic-shell)" stroke="#829889" stroke-width="2"><path d="M88 135h76q26 85 0 170H88q-31-85 0-170Z"/><ellipse cx="88" cy="220" rx="29" ry="85"/><ellipse cx="164" cy="220" rx="29" ry="85"/><ellipse cx="251" cy="220" rx="25" ry="71"/><ellipse cx="345" cy="220" rx="19" ry="61"/><ellipse cx="453" cy="220" rx="29" ry="82"/><ellipse cx="562" cy="220" rx="30" ry="91"/></g><g fill="url(#optic-glass)" stroke="#b0c1b6" stroke-width="2"><ellipse cx="251" cy="220" rx="15" ry="59"/><ellipse cx="453" cy="220" rx="17" ry="70"/><ellipse cx="562" cy="220" rx="18" ry="78"/></g><ellipse cx="345" cy="220" rx="8" ry="28" fill="#091411"/><path d="M50 168H251L345 202 453 177 608 220 453 263 345 238 251 272H50" opacity=".86" fill="none" stroke="var(--optic-accent)" stroke-width="2"/><path d="M196 113H227M280 113H320M372 113H426M486 113H532" stroke="var(--optic-accent)" stroke-width="3" marker-end="none"/><path d="M227 113l-8-5v10Z M320 113l-8-5v10Z M426 113l-8-5v10Z M532 113l-8-5v10Z" fill="var(--optic-accent)"/></g>
        <g class="optic-play"><use href="#optic-lens" transform="translate(145 34) scale(.74)"/><path d="M126 123 Q330 -15 536 125 M126 317 Q330 455 536 315" fill="none" stroke="var(--optic-accent)" stroke-width="3" stroke-dasharray="9 7"/><path d="M536 125l-15-3 10-12Z M126 317l15 3-10 12Z" fill="var(--optic-accent)"/></g>
      </svg><figcaption lang="en">SION / CREATIVE OPTICS</figcaption>
    </figure>
    <nav class="process-controls" aria-label="探索創作流程">${steps.map((s,i)=>`<button type="button" data-process="${i}" aria-pressed="${i===0}"><span>0${i+1}</span><b>${s.word}</b><i aria-hidden="true">${s.symbol}</i></button>`).join('')}</nav>
  </div>`;
  document.querySelector('#work').before(process);
  const sticky=process.firstElementChild,caption=process.querySelector('.process-caption'),buttons=[...process.querySelectorAll('[data-process]')];
  let selected=-1,bounds={top:0,height:1,stage:1};
  const select=index=>{if(index===selected)return;selected=index;const step=steps[index];process.dataset.step=String(index);buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));caption.querySelector('h3').textContent=step.title;caption.querySelector('p').textContent=step.copy;};
  buttons.forEach((button,i)=>button.addEventListener('click',()=>{select(i);schedule();}));select(0);
  const visual=process.querySelector('.optical-visual');let rotation=0,dragStart=null;
  const rotate=delta=>{rotation+=delta;visual.style.setProperty('--optic-rotation',rotation+'deg');};
  visual.addEventListener('pointerdown',e=>{if(selected===3&&e.isPrimary){dragStart=e.clientX;visual.setPointerCapture(e.pointerId);}});
  visual.addEventListener('pointermove',e=>{if(dragStart!==null){rotate((e.clientX-dragStart)*.65);dragStart=e.clientX;}});
  ['pointerup','pointercancel','lostpointercapture'].forEach(name=>visual.addEventListener(name,()=>{dragStart=null;}));
  visual.addEventListener('keydown',e=>{if(selected===3&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();rotate(e.key==='ArrowLeft'?-12:12);}});

  const signals=document.createElement('div');signals.className='signal-field';signals.setAttribute('aria-hidden','true');
  signals.innerHTML=`<svg viewBox="0 0 1200 800" preserveAspectRatio="none"><path class="signal-wire" d="M-50 650C240 380 330 710 580 340S930 140 1250 250"/><path class="signal-wire" d="M-60 130C210 430 600-100 880 220S1080 580 1260 420"/><path class="signal-wire" d="M200 880C440 500 800 740 1060-90"/><g>${Array.from({length:24},(_,i)=>`<circle cx="${(i*181+47)%1200}" cy="${(i*137+61)%800}" r="${i%4===0?3:1.5}"/>`).join('')}</g></svg><span class="signal-coordinate">SION / CREATIVE FIELD</span>`;
  world.prepend(signals);
  const props=document.createElement('div');props.className='orbit-props';props.setAttribute('aria-hidden','true');
  props.innerHTML='<div class="prop-orbit"></div><div class="prop-film"><i></i><span>FRAME / 01</span><b>◎</b><small>SION / CREATIVE OPTICS</small></div><div class="prop-swatches"><i></i><i></i><i><b>✳</b><span>IDEAS<br>MADE<br>VISIBLE.</span></i></div><div class="prop-code">〈<i>/</i>〉</div>';
  document.querySelector('.scene-fallback').append(props);

  const ticker=document.createElement('div');ticker.className='craft-ticker';ticker.setAttribute('aria-hidden','true');const words='STORY ✳ DESIGN ↗ FILM ◎ MOTION ✳ INTERACTION ⌘ ';
  ticker.innerHTML=`<div>${Array.from({length:4},()=>`<span>${words}</span>`).join('')}</div>`;document.querySelector('#lab').before(ticker);
  const cases=[...document.querySelectorAll('.creative-case')];
  const covers=cases.map(card=>card.querySelector('.creative-image-button img').src);
  cases.forEach((card,i)=>{const stack=document.createElement('div');stack.className='reel-stack';stack.setAttribute('aria-hidden','true');stack.innerHTML=`<img src="${covers[(i+1)%cases.length]}" alt="" loading="lazy"><img src="${covers[(i+2)%cases.length]}" alt="" loading="lazy">`;card.prepend(stack);});

  const atlas=document.createElement('div');atlas.className='project-atlas';atlas.setAttribute('role','group');atlas.setAttribute('aria-label','展品星圖');
  atlas.innerHTML=`<svg class="atlas-wires" viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true"><path d="M150 80Q600 380 1050 80M150 200Q600-30 1050 200M150 320Q600 90 1050 320M150 80L450 200L750 80L1050 200L750 320L450 200L150 320M450 80L750 200L1050 320M150 200L450 320L750 200L1050 80"/></svg>
    <div class="atlas-nodes">${projects.map(p=>`<a href="${projectPath(p)}" data-atlas="${p.id}"><i aria-hidden="true">${p.category==='games'?'✳':p.category==='tools'?'⌘':'◎'}</i><b>${escape(p.title)}</b><em aria-hidden="true">↗</em></a>`).join('')}</div>`;
  document.querySelector('#lab-details > summary').after(atlas);
  const halo=document.createElement('div');halo.className='pointer-halo';halo.setAttribute('aria-hidden','true');halo.innerHTML='<i></i><span>VIEW</span>';document.body.append(halo);
  let pointer={x:0,y:0,seen:false,target:null},box=null;
  const pointerMove=event=>{
    if(event.pointerType==='touch')return;pointer.x=event.clientX;pointer.y=event.clientY;pointer.seen=true;
    const target=event.target.closest('a,button,summary,.about-photo');
    if(target!==pointer.target){pointer.target=target;box=target?.getBoundingClientRect()??null;halo.classList.toggle('over-control',!!target);halo.querySelector('span').textContent=target?.matches('a')?'OPEN':target?.matches('[data-atlas]')?'PLAY':'VIEW';}
    if(target&&!box)box=target.getBoundingClientRect();
    if(target&&box){target.style.setProperty('--hover-x',`${(event.clientX-box.left)/box.width*100}%`);target.style.setProperty('--hover-y',`${(event.clientY-box.top)/box.height*100}%`);}
  };
  const measured=new Map(),ambient=[ticker,atlas];
  function measure(y){const r=process.getBoundingClientRect();bounds={top:r.top+y,height:r.height,stage:sticky.offsetHeight};ambient.forEach(el=>{const r=el.getBoundingClientRect();measured.set(el,{top:r.top+y,height:r.height});});box=null;}
  function update({y,h,time,paused,reduced,phase,p,flat}){
    const progress=clamp((y-bounds.top)/Math.max(1,bounds.height-bounds.stage));
    // The compact optical stage changes only on deliberate interaction.
    process.style.setProperty('--process-progress',String(progress));process.classList.toggle('is-inview',bounds.top<y+h&&bounds.top+bounds.height>y);
    world.dataset.phase=phase;
    world.dataset.studio=String(selected);
    world.style.setProperty('--signal-offset',`${-time*35}px`);world.style.setProperty('--signal-wave',`${Math.sin(time*.3)*12}px`);
    world.style.setProperty('--prop-sway',`${Math.sin(time*.42)*7}px`);world.style.setProperty('--prop-turn',`${Math.sin(time*.35)*12}deg`);
    world.style.setProperty('--orbit-turn',`${time*2.6}deg`);world.style.setProperty('--scan-position',`${(time*12)%120}%`);
    const accents=phase==='home'?clamp((p-1)*.45)*.55:phase==='process'?1:.62;
    world.style.setProperty('--prop-presence',String(accents));
    ambient.forEach(el=>{const r=measured.get(el);if(r)el.classList.toggle('is-inview',r.top<y+h&&r.top+r.height>y);});
    if(pointer.seen){halo.style.transform=`translate(${pointer.x}px,${pointer.y}px)`;halo.classList.add('is-visible');}
    halo.classList.toggle('is-paused',paused||reduced);
    document.querySelector('#featured-project').style.setProperty('--scan-position',`${(time*12)%120}%`);
    return {studioMode:selected,accents:reduced?0:accents,processProgress:progress};
  }
  return {process,measure,update,pointerMove,dispose:()=>halo.remove()};
}
