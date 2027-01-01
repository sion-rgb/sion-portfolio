import { creativeWorks, experience, featuredWorks, portfolioEntries, projects } from './data.js';
import { domains, mochi, profile, unionMetrics, unionMetricSource } from './portfolio-profile.js';

export const esc = value => String(value).replace(/[&<>"']/g, c => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
}[c]));
const byId = id => portfolioEntries.find(item => item.id === id);

export function portfolioMarkup(base) {
  const path = p => base + p;
  const asset = p => path('assets/' + p);
  const link = (href, name, extra = '') => '<a href="' + esc(href) + '" ' + extra + '>' + esc(name) + '</a>';
  const external = (href, name) => link(href, name + ' ↗', 'target="_blank" rel="noopener"');
  const marks = (id, className = '') => '<svg class="' + className + '" viewBox="0 0 24 24" aria-hidden="true"><use href="' + asset('mochi/icons.svg#' + id) + '"></use></svg>';
  const img = (file, alt, width, height, extra = '') => '<img src="' + asset(file) + '" alt="' + esc(alt) + '" width="' + width + '" height="' + height + '" ' + extra + '>';
  const featureFacts = featuredWorks.map(({id,href,proof,en}) => {
    const item = byId(id);
    const title = id === 'union' ? item.client : item.title;
    return '<li><a href="' + href + '"><span lang="en">' + en + '</span><strong>' + esc(title) +
      '</strong><small>' + esc(proof) + '</small><i aria-hidden="true">↗</i></a></li>';
  }).join('');
  const videoUrl = 'https://www.youtube.com/watch?v=' + mochi.video;
  const media = [
    '<figure class="mochi-shots-main">' + img('mochi/' + mochi.gallery[0].image, mochi.gallery[0].title, mochi.gallery[0].width, mochi.gallery[0].height, 'loading="lazy"') + '<figcaption>' + mochi.gallery[0].title + '</figcaption></figure>',
    ...mochi.gallery.slice(1).map(shot => '<figure>' + img('mochi/' + shot.image, shot.title, shot.width, shot.height, 'loading="lazy"') + '<figcaption>' + shot.title + '</figcaption></figure>')
  ].join('');
  const stat = ({number,unit,prefix,label},i) => '<strong>' + prefix + number.toFixed(1) + (i === 0 ? '<span>' + unit + '</span>' : unit) + '</strong><p>' + label + '</p>';

  const hero = [
    '<div class="brand-main">',
    '<div class="brand-copy"><p class="brand-kicker" lang="en">Creative Workbench <span></span> Hong Kong / 2027</p>',
    '<h1><span lang="en">Sion <em>Ng</em></span><span class="brand-position" lang="en">Digital Marketing,<br>Multimedia &amp; AI Solutions</span></h1>',
    '<p class="brand-headline">' + profile.headline.join('<br>') + '</p>',
    '<p class="brand-role">' + esc(profile.roleCn + ' · ' + profile.company) + '<small>' + esc(profile.roleSource + ' · ' + profile.roleSince + ' 起') + '</small></p>',
    '<p class="brand-problem">讓品牌更容易被找到、被理解，讓團隊用更精簡的流程製作內容。</p>',
    '<div class="brand-actions"><a class="brand-primary" href="#selected">查看作品 <span lang="en">Work</span></a>',
    link(path(profile.cv), '下載履歷 / CV', 'download'),
    '<a href="#contact">聯絡我 <span lang="en">Contact</span></a></div>',
    '</div>',
    '<figure class="brand-image"><a href="#mochi" aria-label="查看 Mochi Stage 旗艦案例"><div class="brand-frame">',
    '<picture><source media="(max-width:700px)" srcset="' + asset('mochi/demo-small.webp') + '">' +
    img(mochi.image, mochi.alt,1280,720,'fetchpriority="high"') + '</picture></div>',
    '<figcaption><span><b>Mochi Stage</b><small>' + mochi.imageSource + '</small></span><span class="brand-image-link">查看案例 ↗</span></figcaption></a></figure>',
    '</div><ul class="brand-facts" aria-label="四個代表作品">' + featureFacts + '</ul>'
  ].join('');

  const selected = featuredWorks.map(({id,href,proof,en}) => {
    const item = byId(id);
    const title = id === 'union' ? item.client : item.title;
    const fallback = '<div class="selected-tool">' + marks('export') + '<span>Pixel<br>Media Toolbox</span></div>';
    return '<article class="selected-card ' + (id === mochi.id ? 'selected-flagship' : '') + '"><a href="' + href + '">' +
      (item.image ? img(item.image,item.alt ?? title, id===mochi.id ? 1280 : 800,id===mochi.id ? 720 : 515,'loading="lazy"') : fallback) +
      '<div><p lang="en">' + en + '</p><h3>' + esc(title) + '</h3><p>' + esc(proof) + '</p><i aria-hidden="true">↗</i></div></a></article>';
  }).join('');

  const caseStudy = [
    '<header class="flagship-heading"><p class="eyebrow" lang="en">AI &amp; INTERACTIVE SOLUTIONS</p><h2 id="mochi-title">' + esc(mochi.fullTitle) + '</h2><p class="flagship-en" lang="en">' + mochi.english + '</p>',
    '<div class="flagship-line"><span class="status-label">' + mochi.status + '</span><p>v' + mochi.version + ' · Sion Ng 自主構思與 AI 協作開發</p></div></header>',
    '<div class="mochi-overview"><div class="mochi-demo"><div class="mochi-player" data-video-container>',
    img(mochi.image, mochi.alt,1280,720,'loading="lazy"'),
    '<button class="demo-button" type="button" data-video="' + mochi.video + '">' + marks('play') + ' 播放實測 Demo</button></div>',
    '<p class="mochi-caption"><span>公開示範 · <time datetime="' + mochi.date + '">2027 年 1 月 1 日</time></span>' + external(videoUrl,'在 YouTube 觀看') + '</p></div>',
    '<ol class="mochi-cases">' + mochi.sections.map(section=>'<li><h3>' + section.title + '<small lang="en">' + section.en + '</small></h3><p>' + section.body + '</p></li>').join('') + '</ol></div>',
    '<section class="mochi-systems" aria-labelledby="pipeline-title"><header><p class="eyebrow" lang="en">SIGNAL &amp; STAGE</p><h3 id="pipeline-title">從聲波，到舞台。</h3></header>',
    '<div class="mochi-technical"><div class="mochi-flow"><div class="diagram-tiles" aria-label="聲音至影片的五個步驟">' + mochi.flow.map(([id,title,description],index) =>
      '<button type="button" data-mochi-step="' + index + '" aria-pressed="' + (index===0) + '" aria-controls="mochi-step-description" data-description="' + esc(description) + '">' + marks(id) + '<span>' + title + '</span></button>').join('') +
      '</div><p id="mochi-step-description" class="flow-description" aria-live="polite">' + mochi.flow[0][2] + '</p>',
    '<figure>' + img('mochi/signal.svg','兩路音軌分開分析後，轉為對應兩名角色的 Viseme 曲線，最後同步至時間軸與輸出。',960,420,'loading="lazy"') +
      '<figcaption>訊號流程 · A／B 音訊、分人分析、Viseme 與製片</figcaption></figure>',
    '<details class="mochi-architecture"><summary>查看產品架構圖 / Architecture</summary><figure>' + img('mochi/architecture.svg','本機媒體經音訊分析進入多軌工程，再透過舞台預覽或 CLI、MCP 輸出。',960,480,'loading="lazy"') +
      '<figcaption>本機工作流 · 影片匯出、工程保存與桌面整合</figcaption></figure></details>',
    '</div><figure class="miniature"><div class="miniature-view" data-miniature>' +
      img('mochi/mochi-stage.webp','BOB 微縮舞台，包含雙咪高峰、控制台、波形投影幕、燈光及攝影機。',1080,760,'loading="lazy"') +
      '<div class="miniature-canvas"></div></div><figcaption><div><strong>BOB 微縮舞台</strong><small>展品模型 · 雙主持工作流的立體示意</small></div>' +
      '<div class="miniature-controls"><button type="button" data-miniature-toggle aria-expanded="false">旋轉 3D 展品</button><button type="button" data-miniature-angle hidden>轉 45°</button></div></figcaption><p class="miniature-status" aria-live="polite" data-miniature-status></p></figure></div></section>',
    '<details class="mochi-gallery"><summary>實機畫面與七場分鏡 / Product Gallery</summary><div>' + media + '</div></details>',
    '<details class="mochi-history"><summary>開發歷程 2.1 → 3.0.4 / Development Notes</summary><ol>' + mochi.history.map(([version,body])=>'<li><b>' + version + '</b><span>' + body + '</span></li>').join('') + '</ol></details>'
  ].join('');

  const index = portfolioEntries.map(item => {
    const repository = item.repositoryUrl ?? (item.client || item.storeStatus || !item.category ? null : 'https://github.com/sion-rgb/' + item.id);
    const links = [
      item.caseUrl && link(item.caseUrl,'案例詳情 ↗'),
      item.link && external(item.link,item.linkLabel),
      repository && external(repository,item.repositoryLabel ?? 'GitHub'),
      item.demo && external(item.demo,'開啟體驗'),
      ...(item.links ?? []).map(({label,url})=>external(url,label))
    ].filter(Boolean).join('');
    const thumb = item.image && (item.stillImage
      ? '<picture><source media="(prefers-reduced-motion: reduce)" srcset="' + asset(item.stillImage) + '">' + img(item.image,item.alt,800,500,'loading="lazy"') + '</picture>'
      : img(item.image,item.alt ?? item.title,800,500,'loading="lazy"'));
    return '<details class="project-row" id="project-' + item.id + '" data-id="' + item.id + '" data-category="' + item.domain + '"><summary><span class="project-marker" aria-hidden="true"></span><h3>' +
      esc(item.id === 'union' ? item.client : item.title) + '</h3><span class="project-category">' + domains[item.domain].name + '</span><span class="project-plus" aria-hidden="true">＋</span></summary><div class="project-detail' + (thumb?'':' no-thumbnail') + '">' +
      (thumb || '') + '<div><p class="project-subtitle">' + esc(item.subtitle) + '</p><p class="project-description">' + esc(item.description) + '</p>' +
      (item.image ? '<p class="project-image-source">' + esc(item.imageSource) + '</p>' : '') + '<div class="project-tags">' +
      item.tags.map(tag=>'<span>' + esc(tag) + '</span>').join('') + '</div>' +
      (item.storeStatus ? '<p class="project-store-status">' + esc(item.storeStatus) + '</p>' : '') +
      '<div class="project-card-links">' + links + '</div></div></div></details>';
  }).join('');

  const reel = creativeWorks.map((item,i) => '<article class="creative-case"><div class="case-copy"><p class="eyebrow">' + esc(item.category) + '</p><h3>' +
    esc(item.title) + '</h3><p class="case-client">' + esc(item.client) + '</p><p class="case-role">' + esc(item.role) +
    '</p><button class="case-button" data-work="' + item.id + '">作品詳情 ↗</button></div><button class="creative-image-button" data-work="' + item.id + '" aria-label="查看 ' +
    esc(item.client) + ' 作品詳情">' + img(item.image,item.alt,800,516,'loading="lazy"') + '<span class="image-view-label" aria-hidden="true">↗</span></button></article>').join('');

  const timeline = experience.map(item => '<article class="timeline-entry"><p class="timeline-date">' + esc(item.date) + '</p><div><h3>' + esc(item.company) +
    '</h3><p class="timeline-title">' + esc(item.cn) + ' <small lang="en">' + esc(item.title) + '</small></p><p class="timeline-description">' + esc(item.description) + '</p></div></article>').join('');



  const url = profile.personUrl;
  const schema = {
    '@context':'https://schema.org',
    '@graph':[
      { '@type':'Person','@id':url+'#person',name:profile.name,alternateName:profile.alternateName,url,
        description:profile.bioEn,jobTitle:profile.roleEn,homeLocation:{'@type':'Place',name:'Hong Kong'},
        sameAs:profile.sameAs,knowsAbout:['Digital Marketing','Multimedia Production','Search Engine Optimization','AI-assisted Production','Three.js'] },
      { '@type':'CreativeWork','@id':url+'#mochi',name:mochi.fullTitle,alternateName:mochi.english,url:url+'#mochi',
        version:mochi.version,description:mochi.summary,creativeWorkStatus:'Work in progress',image:url+'assets/'+mochi.image,
        creator:{'@id':url+'#person'},subjectOf:{'@type':'VideoObject',name:'Mochi Stage 雙主持實測',uploadDate:mochi.date,
          description:'Mochi Stage 雙主持自動對嘴、導播轉鏡及七個虛擬場地的公開開發展示。',thumbnailUrl:url+'assets/'+mochi.image,
          embedUrl:'https://www.youtube-nocookie.com/embed/'+mochi.video,url:videoUrl}},
      { '@type':'CreativeWork',name:'維港漫步 V5',url:byId('victoria-harbour-walk').demo,creator:{'@id':url+'#person'} }
    ]
  };
  const social = url + 'assets/social-cover-2027.jpg';
  const meta = [
    '<title>'+esc(profile.title)+'</title><meta name="description" content="'+esc(profile.description)+'">',
    '<link rel="canonical" href="'+url+'"><meta property="og:type" content="website"><meta property="og:locale" content="zh_HK">',
    '<meta property="og:title" content="'+esc(profile.title)+'"><meta property="og:description" content="'+esc(profile.description)+'">',
    '<meta property="og:url" content="'+url+'"><meta property="og:image" content="'+social+'"><meta property="og:image:alt" content="Sion Ng Creative Workbench 2027，Mochi Stage 雙主持實機畫面">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+esc(profile.title)+'">',
    '<meta name="twitter:description" content="'+esc(profile.description)+'"><meta name="twitter:image" content="'+social+'">',
    '<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>'
  ].join('\n  ');

  return {
    meta,hero,selected,caseStudy,index,reel,timeline,
    metricTop:stat(unionMetrics[0],0),
    metricNext:unionMetrics.slice(1).map((metric,i)=>'<div>'+stat(metric,i+1)+'</div>').join(''),
    metricSource:esc(unionMetricSource),
    bio:'<p>' + esc(profile.bio) + '</p><p class="bio-english" lang="en">' + esc(profile.bioEn) + '</p>',
    cv:path(profile.cv),portfolio:path(profile.portfolio),
    filters:Object.entries(domains).map(([id,{name,en}])=>'<button data-filter="' + id + '" aria-pressed="false">' + name + '<small lang="en">' + esc(en) + '</small></button>').join(''),
    count:String(portfolioEntries.length),
    defaultFeature:renderFeature(mochi.id,base)
  };
}


export function renderFeature(id, base) {
    const img = (file, alt) => '<img src="' + base + 'assets/' + file + '" alt="' + esc(alt) + '" width="800" height="485" loading="lazy">';
    const external = (href, text) => '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(text) + ' ↗</a>';
    const item = projects.find(p => p.id === id);
    const repository = item.repositoryUrl ?? (item.storeStatus ? null : 'https://github.com/sion-rgb/' + item.id);
    const action = item.caseUrl ? '<a href="' + item.caseUrl + '">閱讀旗艦案例 ↗</a>' : repository ? external(repository,'GitHub') : '';
    return '<article class="feature-layout" data-project="' + item.id + '"><div class="feature-image">' + img(item.image,item.alt ?? item.title) +
      '<span>' + esc(item.imageSource) + '</span></div><div class="feature-copy"><p class="eyebrow">AI &amp; INTERACTIVE SOLUTIONS</p><h3>' + esc(item.title) +
      '</h3><p>' + esc(item.description) + '</p><div class="feature-links">' + action +
      (item.demo ? external(item.demo,'開啟體驗') : '') + '</div>' +
      (item.storeStatus ? '<p class="project-store-status">' + esc(item.storeStatus) + '</p>' : '') + '</div></article>';
  }
