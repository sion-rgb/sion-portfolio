import {initEmbellishments} from './embellishments.js';

const clamp=(value,min=0,max=1)=>Math.min(max,Math.max(min,value));
const mix=(a,b,t)=>a+(b-a)*t;

// One scroll clock drives the whole journey, including the CSS depth fallback.
export function initStory({selectFeature}){
  const root=document.documentElement,story=document.querySelector('.story'),stage=document.querySelector('.story-sticky');
  const host=document.querySelector('#scene-host'),bench=document.querySelector('.workbench');
  const panels=[...document.querySelectorAll('[data-chapter]')],jumps=[...document.querySelectorAll('[data-jump]')];
  const motion=document.querySelector('#scene-motion'),style=document.querySelector('#scene-style'),status=document.querySelector('#scene-status');
  const art=document.querySelector('.bauhaus-art'),assemblyControl=document.querySelector('#bauhaus-assembly'),industrialMotion=document.querySelector('#bauhaus-motion');
  const gardenMotion=document.querySelector('#garden-motion');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const shortScreen=matchMedia('(max-height:480px)');
  root.classList.add('enhanced','journey');host.dataset.renderer='css-depth';
  const world=document.createElement('div');world.className='world-stage';world.setAttribute('aria-hidden','true');
  world.append(bench,host);document.body.prepend(world);
  host.removeAttribute('tabindex');host.removeAttribute('role');host.removeAttribute('aria-label');
  const input=document.createElement('div');input.className='lens-input';input.tabIndex=0;input.setAttribute('role','img');input.setAttribute('aria-label','創作鏡頭。拖曳或使用方向鍵旋轉。');stage.prepend(input);
  const dock=document.createElement('aside');dock.className='motion-dock';dock.setAttribute('aria-label','全頁動畫控制');
  dock.innerHTML='<span class="journey-label">01 / EXPLORE</span><i class="journey-meter" aria-hidden="true"></i>';
  dock.append(motion);document.body.append(dock);
  document.querySelector('#aperture-blades').innerHTML=Array.from({length:9},(_,i)=>`<path d="M 250 95 C 351 105 401 167 393 245 L 293 198 Q 238 201 250 95" fill="${i%2?'#38453f':'#293a34'}" stroke="#97a38f" stroke-opacity=".25" transform="rotate(${i*40} 250 250)"/>`).join('');
  document.querySelector('#lens-ticks').innerHTML=Array.from({length:80},(_,i)=>`<line x1="250" y1="${i%5?51:43}" x2="250" y2="${i%5?58:61}" stroke="#f4ebd8" stroke-width="${i%5?1:2}" opacity=".75" transform="rotate(${i*4.5} 250 250)"/>`).join('');

  const workGrid=document.querySelector('#creative-grid'),cases=[...workGrid.children];
  const workScroll=document.createElement('div');workScroll.className='work-scroll';workGrid.before(workScroll);workScroll.append(workGrid);
  const workNav=document.createElement('nav');workNav.className='work-reel-nav';workNav.setAttribute('aria-label','精選作品');
  workNav.innerHTML=cases.map((_,i)=>`<button type="button" data-case="${i}">0${i+1}</button>`).join('')+'<span class="reel-track" aria-hidden="true"><i></i></span>';
  workGrid.prepend(workNav);
  const workButtons=[...workNav.querySelectorAll('button')];
  workButtons.forEach((button,i)=>button.setAttribute('aria-label',cases[i].querySelector('h3').textContent));
  cases.forEach((card,i)=>{card.dataset.caseIndex=String(i);card.style.setProperty('--case-direction',i%2?1:-1);});
  const labDetails=document.querySelector('#lab-details');
  const lab=document.querySelector('.lab-showcase'),labScroll=document.createElement('div');labScroll.className='lab-scroll';lab.before(labScroll);labScroll.append(lab);
  const labButtons=[...document.querySelectorAll('[data-feature]')];
  const labGauge=document.createElement('div');labGauge.className='lab-gauge';labGauge.setAttribute('aria-hidden','true');labGauge.innerHTML='<i></i>';lab.append(labGauge);

  const effects=initEmbellishments({world,schedule});
  const regionNodes=[story,effects.process,document.querySelector('#work'),document.querySelector('#lab')];
  const names=['展覽','光學互動','展品','星圖'];
  const navigation=[...document.querySelectorAll('.desktop-nav a')];
  const dockLabel=dock.querySelector('.journey-label');
  const positions=new Map();let dirty=true,stageHeight=innerHeight,workHeight=0,labHeight=0,pageTravel=1,lastRegion=-1;
  let orderedRegions=[];
  let paused=reduced.matches,disassembled=false,dragging=false,lastX=0,lastY=0,turn=0,tilt=0,pointerX=0,pointerY=0;
  let time=0,lastFrame=0,frame=0,graphics=null,disposed=false,active=-1,workActive=-1,readingReel=false,labActive=-1,manualLab=-1,loadingGraphics=false,graphicsUnavailable=false;
  let assembly=0,exploded=false;
  const poses=[{rx:.20,ry:-.28,scale:1,explode:0},{rx:.12,ry:-.64,scale:.92,explode:.4},{rx:-.2,ry:.86,scale:.84,explode:1.2},{rx:-.25,ry:-.28,scale:.97,explode:.16}];
  const colors=['#29291f','#191f1b','#b6492b','#263e33'];
  function measure(){
    const y=scrollY;[...regionNodes,workScroll,labScroll].forEach(el=>{const r=el.getBoundingClientRect();positions.set(el,{top:r.top+y,height:r.height});});
    orderedRegions=[...regionNodes].sort((a,b)=>positions.get(a).top-positions.get(b).top);
    stageHeight=stage.offsetHeight;workHeight=workGrid.offsetHeight;labHeight=lab.offsetHeight;pageTravel=Math.max(1,root.scrollHeight-innerHeight);effects.measure(y);dirty=false;
  }
  const travel=node=>Math.max(1,node.offsetHeight-(node===story?stage.offsetHeight:node===workScroll?workGrid.offsetHeight:lab.offsetHeight));
  function jumpTo(node,index,count){const top=node.getBoundingClientRect().top+scrollY;scrollTo({top:top+travel(node)*index/(count-1),behavior:reduced.matches?'instant':'smooth'});}
  function controls(){
    root.classList.toggle('motion-paused',paused);root.classList.toggle('motion-reduced',reduced.matches);
    motion.disabled=reduced.matches;motion.setAttribute('aria-pressed',String(paused));motion.textContent=reduced.matches?'減少動態 ✓':paused?'播放動態 ▷':'暫停動態 Ⅱ';motion.setAttribute('aria-label',reduced.matches?'已依系統設定減少動態':paused?'播放全頁自動動態':'暫停全頁自動動態');
    gardenMotion.disabled=reduced.matches;
    gardenMotion.setAttribute('aria-pressed',String(paused));
    gardenMotion.textContent=reduced.matches?'靜態石庭':paused?'播放水面':'暫停水面';
    industrialMotion.disabled=reduced.matches;industrialMotion.setAttribute('aria-pressed',String(paused));industrialMotion.textContent=reduced.matches?'減少動態':paused?'播放動態':'暫停動態';
    style.setAttribute('aria-pressed',String(disassembled));style.textContent=disassembled?'組合鏡頭 −':'拆解鏡頭 ＋';
    status.textContent=reduced.matches?'減少動態 · 作品全部展開':'拖曳鏡頭，換個角度。';
    dirty=true;lastFrame=0;schedule();
  }
  function setCase(index,flat){
    const reading=true;
    if(workActive===index&&reading===readingReel)return;
    workActive=index;readingReel=reading;
    cases.forEach((card,i)=>{const selected=i===index;card.classList.toggle('reel-active',selected);card.inert=!selected&&!reading;card.setAttribute('aria-hidden',String(!selected&&!reading));});
    workButtons.forEach((button,i)=>{button.setAttribute('aria-current',i===index?'true':'false');});workGrid.dataset.active=String(index);
  }
  function render(now){
    frame=0;if(disposed||document.hidden)return;if(dirty)measure();
    const y=scrollY,h=innerHeight,w=innerWidth,mobile=w<=780,reduce=reduced.matches;
    const theme=root.classList.contains('museum-theme')?'museum':root.classList.contains('bauhaus-theme')?'bauhaus':root.classList.contains('wabi-theme')?'wabi':'workbench',flat=theme!=='workbench';
    const dt=lastFrame?Math.min((now-lastFrame)/1000,.04):0;lastFrame=now;if(!paused&&!dragging)time+=dt;
    const storyBounds=positions.get(story),p=flat?0:clamp((y-storyBounds.top)/Math.max(1,storyBounds.height-stageHeight))*3;
    const chapter=Math.round(p);
    if(chapter!==active){active=chapter;panels.forEach((panel,i)=>{const selected=i===chapter;panel.classList.toggle('active',selected);panel.inert=!selected&&!reduce;panel.setAttribute('aria-hidden',String(!selected&&!reduce));});jumps.forEach((button,i)=>{if(i===chapter)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');});}
    // Reduced motion exposes all content and removes the long pinned galleries.
    if(reduce){panels.forEach(panel=>{panel.inert=false;panel.setAttribute('aria-hidden','false');});cases.forEach(card=>{card.inert=false;card.setAttribute('aria-hidden','false');});}
    if(shortScreen.matches)cases.forEach(card=>{card.inert=false;card.setAttribute('aria-hidden','false');});
    const regionAt=offset=>orderedRegions.findLast(node=>positions.get(node).top<=y+offset)??orderedRegions[0];
    const activeNode=regionAt(h*.26);
    const region=regionNodes.indexOf(activeNode);
    const regionBox=positions.get(activeNode),regionProgress=clamp((y+h*.7-regionBox.top)/(regionBox.height+h*.4));
    const phase=activeNode.id||'closing';
    const exhibitVisible=y+h>storyBounds.top && y+80<storyBounds.top+storyBounds.height;
    const studioVisible=theme!=='museum' && exhibitVisible;
    dock.hidden=!exhibitVisible;
    const studioState=effects.update({y,h,time,paused,reduced:reduce,phase,p,flat});
    root.dataset.journey=String(region);
    host.dataset.chapter=phase==='home'?String(chapter):phase;
    world.style.visibility=studioVisible?'visible':'hidden';
    if(studioVisible)loadGraphics();
    if(region!==lastRegion){dockLabel.textContent=names[region];lastRegion=region;}
    root.style.setProperty('--page-progress',String(y/pageTravel));
    root.style.setProperty('--story-p',String(p/3));story.style.setProperty('--story-color',colors[chapter]);
    world.style.setProperty('--bench-opacity',String(phase==='home'?1-clamp(p*1.65):0));
    const segment=Math.min(2,Math.floor(p)),t=p-segment,a=poses[segment],b=poses[segment+1];
    const baseDiameter=mobile?Math.min(w*(h<=700?.66:.77),500):Math.min(w*.42,570);
    const targets=[
      {x:mobile?.51:.49,y:mobile?(h<=700?.51:.48):.55,d:baseDiameter,opacity:1,rx:mix(a.rx,b.rx,t),ry:mix(a.ry,b.ry,t),scale:mix(a.scale,b.scale,t),explode:mix(a.explode,b.explode,t)},
      {x:mobile?.52:.68,y:.43,d:mobile?Math.min(w*.47,220):Math.min(w*.28,410),opacity:1,rx:.1,ry:-.28+studioState.studioMode*.26,scale:1,explode:studioState.studioMode===2?.7:.08},
      {x:.86,y:.28,d:mobile?150:260,opacity:.28,rx:.4,ry:-.4,scale:1,explode:.3},
      {x:.89,y:.22,d:mobile?130:240,opacity:.35,rx:.2,ry:1.1,scale:1,explode:.85}
    ];
    const target=targets[region],prev=targets[Math.max(0,region-1)];
    const blend=region===0?1:clamp((y+h*.3-regionBox.top)/(h*.55));
    const moving=!reduce&&!paused;
    assembly=moving?mix(assembly,Number(exploded),1-Math.exp(-dt*9)):Number(exploded);
    const state={rx:mix(prev.rx,target.rx,blend)+tilt+(moving?pointerY*.07:0),ry:mix(prev.ry,target.ry,blend)+turn+Math.sin(time*.45)*.09+(moving?pointerX*.1:0),rz:-.22+Math.sin(time*.3)*.05,scale:mix(prev.scale,target.scale,blend),explode:disassembled?1.4:mix(prev.explode,target.explode,blend),centerX:mix(prev.x,target.x,blend),centerY:mix(prev.y,target.y,blend),diameter:mix(prev.d,target.d,blend),time,mobile,p,compact:mobile&&h<=700,theme,assembly,...studioState};
    if(region>0&&!reduce){state.ry+=regionProgress*.6;state.rx+=Math.sin(regionProgress*Math.PI)*.18;}
    const opacity=mix(prev.opacity,target.opacity,blend);
    host.style.opacity=String(opacity);
    world.style.setProperty('--lens-x',`${state.centerX*100}%`);world.style.setProperty('--lens-y',`${state.centerY*100}%`);world.style.setProperty('--lens-size',`${state.diameter}px`);
    world.style.setProperty('--scene-tilt',`${state.rx*180/Math.PI}deg`);world.style.setProperty('--scene-turn',`${state.ry*180/Math.PI}deg`);world.style.setProperty('--scene-scale',String(state.scale));world.style.setProperty('--explode',String(state.explode));world.style.setProperty('--scene-y',`${Math.sin(time*.4)*3}px`);
    if(studioVisible&&(!reduce||theme==='bauhaus'))graphics?.render(state);

    const wb=positions.get(workScroll),wp=clamp((y-wb.top)/Math.max(1,wb.height-workHeight));
    const wi=Math.min(cases.length-1,Math.floor(wp*cases.length));setCase(wi,flat);
    workGrid.style.setProperty('--reel-progress',String(wp));
    cases.forEach((card,i)=>{const distance=clamp((wp*cases.length-i)-.5,-1,1);card.style.setProperty('--card-drift',String(reduce?0:distance));card.style.setProperty('--ambient',String(moving?Math.sin(time*.5)*1.4:0));});
    const lb=positions.get(labScroll),lp=clamp((y-lb.top)/Math.max(1,lb.height-labHeight));
    const li=Math.min(labButtons.length-1,Math.floor(lp*labButtons.length));
    if(labDetails.open&&li!==labActive){labActive=li;manualLab=-1;}
    lab.style.setProperty('--lab-progress',String(lp));lab.style.setProperty('--screen-turn',`${moving?Math.sin(time*.45)*1.3+pointerX*1.4:0}deg`);lab.style.setProperty('--screen-lift',`${moving?Math.sin(time*.65)*4:0}px`);
    lab.classList.toggle('is-inview',labDetails.open&&lb.top<y+h&&lb.top+lb.height>y);
    const mainSections=[...document.querySelectorAll('main > section[id]'),document.querySelector('#contact')];
    const currentSection=mainSections.findLast(section=>section.getBoundingClientRect().top<innerHeight*.28)?.id ?? 'landing';
    const current=['process','work','lab'].includes(currentSection)?'home':currentSection;
    document.body.classList.toggle('light-header',flat||regionAt(30).id==='work');navigation.forEach(link=>link.classList.toggle('current',link.hash===`#${current}`));
    if(!paused&&!reduce&&studioVisible)frame=requestAnimationFrame(render);
  }
  function schedule(){if(!frame&&!disposed&&!document.hidden)frame=requestAnimationFrame(render);}
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',()=>{dirty=true;schedule();},{passive:true});
  const layoutObserver=new ResizeObserver(()=>{dirty=true;schedule();});layoutObserver.observe(document.querySelector('main'));
  labDetails.addEventListener('toggle',()=>{dirty=true;labActive=-1;schedule();});
  document.addEventListener('visibilitychange',()=>{lastFrame=0;if(document.hidden){cancelAnimationFrame(frame);frame=0;}else schedule();});
  motion.addEventListener('click',()=>{paused=!paused;controls();});style.addEventListener('click',()=>{disassembled=!disassembled;controls();});
  gardenMotion.addEventListener('click',()=>{paused=!paused;controls();});
  industrialMotion.addEventListener('click',()=>{paused=!paused;controls();});
  assemblyControl.addEventListener('click',()=>{
    exploded=!exploded;art.dataset.exploded=String(exploded);
    assemblyControl.setAttribute('aria-pressed',String(exploded));
    assemblyControl.innerHTML=exploded?'組合構件 <span aria-hidden="true">−</span>':'拆解構件 <span aria-hidden="true">＋</span>';
    schedule();
  });
  reduced.addEventListener('change',()=>{paused=reduced.matches;active=-1;workActive=-1;controls();});
  shortScreen.addEventListener('change',()=>{workActive=-1;dirty=true;schedule();});
  jumps.forEach(button=>button.addEventListener('click',()=>jumpTo(story,Number(button.dataset.jump),4)));
  workButtons.forEach(button=>button.addEventListener('click',()=>{
    const index=Number(button.dataset.case);
    if(readingReel) cases[index].scrollIntoView();
    else jumpTo(workScroll,index+.12,cases.length+1);
  }));
  labButtons.forEach((button,i)=>button.addEventListener('click',()=>{manualLab=i;labActive=Math.min(labButtons.length-1,Math.floor(clamp((scrollY-(positions.get(labScroll)?.top??0))/travel(labScroll))*labButtons.length));lab.dataset.manual=String(manualLab);schedule();}));
  if(location.hash==='#intro')jumpTo(story,1,4);
  const release=()=>{dragging=false;schedule();};
  input.addEventListener('pointerdown',event=>{if(!event.isPrimary||event.button!==0)return;dragging=true;lastX=event.clientX;lastY=event.clientY;if(event.pointerType==='mouse')input.setPointerCapture(event.pointerId);});
  input.addEventListener('pointermove',event=>{if(!dragging)return;turn+=(event.clientX-lastX)*.005;tilt=clamp(tilt+(event.clientY-lastY)*.003,-.65,.65);lastX=event.clientX;lastY=event.clientY;schedule();});
  ['pointerup','pointercancel','lostpointercapture'].forEach(name=>input.addEventListener(name,release));window.addEventListener('blur',release);
  input.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return;event.preventDefault();if(event.key==='ArrowLeft')turn-=.18;if(event.key==='ArrowRight')turn+=.18;if(event.key==='ArrowUp')tilt=clamp(tilt-.12,-.65,.65);if(event.key==='ArrowDown')tilt=clamp(tilt+.12,-.65,.65);schedule();});
  window.addEventListener('pointermove',event=>{pointerX=event.clientX/innerWidth-.5;pointerY=event.clientY/innerHeight-.5;effects.pointerMove(event);schedule();},{passive:true});
  function loadGraphics(){if(graphics||graphicsUnavailable||loadingGraphics||root.classList.contains('museum-theme')||reduced.matches&&!root.matches('.bauhaus-theme')||disposed)return;loadingGraphics=true;import('./scene.js').then(({initScene})=>{if(!disposed){graphics=initScene(host,schedule);if(!graphics)graphicsUnavailable=true;schedule();}}).catch(error=>{graphicsUnavailable=true;host.classList.remove('scene-ready');host.dataset.renderer='css-depth';host.dataset.rendererError=String(error?.message??error);}).finally(()=>{loadingGraphics=false;});}
  window.addEventListener('portfolio-theme-change',()=>{
    if(root.classList.contains('bauhaus-theme'))art.prepend(world);
    else if(root.classList.contains('wabi-theme'))story.prepend(world);
    else if(world.parentElement!==document.body)document.body.prepend(world);
    active=-1;workActive=-1;labActive=-1;dirty=true;schedule();
  });
  window.addEventListener('pagehide',event=>{if(event.persisted)return;disposed=true;cancelAnimationFrame(frame);layoutObserver.disconnect();graphics?.dispose();effects.dispose();},{once:true});
  controls();
}
