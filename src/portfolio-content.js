import { creativeWorks, experience, exhibitPreviews, featuredWorks, portfolioEntries, projectById } from './data.js';
import { domains, mochi, profile, union, unionMetrics, unionMetricSource } from './portfolio-profile.js';
import { anchorPath, pages, pageAnchors, projectPath } from './routes.js';

export const esc = value => String(value).replace(/[&<>"']/g, c => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
}[c]));
export function portfolioMarkup(base, page='home') {
  const path = p => p.startsWith('#') ? p : base + p;
  const asset = p => path('assets/' + p);
  const link = (href, name, extra = '') => '<a href="' + esc(href) + '" ' + extra + '>' + esc(name) + '</a>';
  const external = (href, name) => link(href, name + ' ↗', 'target="_blank" rel="noopener"');
  const marks = (id, className = '') => '<svg class="' + className + '" viewBox="0 0 24 24" aria-hidden="true"><use href="' + asset('mochi/icons.svg#' + id) + '"></use></svg>';
  const img = (file, alt, width, height, extra = '') => '<img src="' + asset(file) + '" alt="' + esc(alt) + '" width="' + width + '" height="' + height + '" ' + extra + '>';
  const highlights = featuredWorks.map(({id,proof,cover}) => {
    const item = projectById(id);
    const image = cover ?? item.image;
    const preview = image
      ? img(image,'',640,360,'loading="lazy" decoding="async"')
      : '<span class="folio-tool-cover" aria-hidden="true">PX<span></span></span>';
    return '<article class="folio-card"><a href="' + path(projectPath(item)) + '"><div class="folio-cover">' + preview +
      '</div><div class="folio-card-copy"><h3>' + esc(item.title) +
      '</h3><p>' + esc(proof) + '</p><i aria-hidden="true">↗</i></div></a></article>';
  }).join('');
  const videoUrl = 'https://www.youtube.com/watch?v=' + mochi.video;
  const media = [
    '<figure class="mochi-shots-main">' + img('mochi/' + mochi.gallery[0].image, mochi.gallery[0].title, mochi.gallery[0].width, mochi.gallery[0].height, 'loading="lazy"') + '<figcaption>' + mochi.gallery[0].title + '</figcaption></figure>',
    ...mochi.gallery.slice(1).map(shot => '<figure>' + img('mochi/' + shot.image, shot.title, shot.width, shot.height, 'loading="lazy"') + '<figcaption>' + shot.title + '</figcaption></figure>')
  ].join('');
  const stat = ({number,unit,prefix,label,accessible},i) => '<strong aria-label="' + esc(accessible) + '">' + prefix +
    number.toFixed(1) + (i === 0 ? '<span>' + unit + '</span>' : unit) + '</strong><p>' + label + '</p>';

  const engravings = ['workbench','wabi','bauhaus','museum'].map(theme =>
    '<svg aria-hidden="true" class="engraving engraving-'+theme+'" viewBox="0 0 400 320"><use href="'+asset('collection/atlas.svg#'+theme)+'"/></svg>').join('');
  const hero = [
    '<div class="folio-shell folio-intro-grid">',
    '<div class="folio-identity"><h1 lang="en">Sion <em>Ng</em></h1><p lang="en">' + esc(profile.discipline) + '</p></div>',
    '<figure class="folio-photo">' + engravings + img('sion-portrait.jpg','Sion Ng 的個人肖像',301,320,'fetchpriority="high"') + '</figure>',
    '<div class="folio-summary"><p class="folio-tagline">' + esc(profile.positioning) + '</p>',
    '<p class="folio-role">' + link('#about',profile.roleCn + ' · ' + profile.company + ' ↗') + '<small>' + esc(profile.roleSince + ' 起 · 依履歷') + '</small></p>',
    '<div class="folio-actions"><a class="folio-primary" href="#selected">查看作品 <span aria-hidden="true">↓</span></a>',
    link(path(profile.cv), '下載履歷 CV', 'download'),
    '<a href="#contact">聯絡我</a></div></div></div>'
  ].join('');

  const caseStudy = [
    '<header class="flagship-heading"><p class="eyebrow" lang="en">AI &amp; INTERACTIVE SOLUTIONS</p><h2 id="mochi-title"><span lang="en">' + esc(mochi.title) +
    '</span><span class="flagship-descriptor">' + esc(mochi.descriptor) + '</span></h2><p class="flagship-en" lang="en">' + mochi.english + '</p>',
    '<div class="flagship-line"><span class="status-label">' + mochi.status + '</span><p>v' + mochi.version + ' · Sion Ng 自主構思與 AI 協作開發</p></div></header>',
    '<div class="mochi-overview"><div class="mochi-demo"><div class="mochi-player" data-video-container>',
    img(mochi.poster, mochi.posterAlt,1280,720,'loading="lazy"'),
    '<button class="demo-button" type="button" data-video="' + mochi.video + '">' + marks('play') + ' 播放實測 Demo</button></div>',
    '<p class="mochi-caption"><span>公開示範 · <time datetime="' + mochi.date + '">2027 年 1 月 1 日</time></span>' + external(videoUrl,'在 YouTube 觀看') + '</p></div>',
    '<ol class="mochi-cases">' + mochi.sections.map(section=>'<li><h2>' + section.title + '<small lang="en">' + section.en + '</small></h2><p>' + section.body + '</p></li>').join('') + '</ol></div>',
    '<section class="mochi-systems" aria-labelledby="pipeline-title"><header><h2 id="pipeline-title">音訊至影片流程</h2></header>',
    '<div class="mochi-technical"><div class="mochi-flow"><figure>' + img('mochi/signal.svg','A／B 兩路音軌各自分析，各自驅動角色嘴型，再經舞台、鏡頭及時間軸輸出影片。',960,420,'loading="lazy"') + '</figure>',
    '<div class="diagram-tiles" role="group" aria-label="查閱各步驟">' + mochi.flow.map(([id,title,description],index) =>
      '<button type="button" data-mochi-step="' + index + '" aria-pressed="' + (index===0) + '" aria-controls="mochi-step-description" data-description="' + esc(description) + '">' + marks(id) + '<span>' + title + '</span></button>').join('') +
      '</div><p id="mochi-step-description" class="flow-description" aria-live="polite">' + mochi.flow[0][2] + '</p>',
    '<details class="mochi-architecture"><summary>查看產品架構圖 / Architecture</summary><figure>' + img('mochi/architecture.svg','本機媒體經音訊分析進入多軌工程，再透過舞台預覽或 CLI、MCP 輸出。',960,480,'loading="lazy"') +
      '</figure></details>',
    '</div><figure class="miniature"><div class="miniature-view" data-miniature>' +
      img('mochi/mochi-stage.webp','BOB 微縮舞台，包含雙咪高峰、控制台、波形投影幕、燈光及攝影機。',1080,760,'loading="lazy"') +
      '<div class="miniature-canvas"></div></div><figcaption><div><strong>BOB 微縮舞台</strong><small>展品模型 · 雙主持工作流的立體示意</small></div>' +
      '<div class="miniature-controls"><button type="button" data-miniature-toggle aria-expanded="false">旋轉 3D 展品</button><button type="button" data-miniature-angle hidden>轉 45°</button></div></figcaption><p class="miniature-status" aria-live="polite" data-miniature-status></p></figure></div></section>',
    '<details class="mochi-gallery"><summary>實機畫面與七場分鏡 / Product Gallery</summary><div>' + media + '</div></details>',
    '<details class="mochi-history"><summary>開發歷程 2.1 → 3.0.4 / Development Notes</summary><ol>' + mochi.history.map(([version,body])=>'<li><b>' + version + '</b><span>' + body + '</span></li>').join('') + '</ol></details>'
  ].join('');

  const index = portfolioEntries.map(item => {
    const row = 'class="project-row" id="project-' + item.id + '" data-id="' + item.id + '" data-category="' + item.domain + '"';
    const title = '<span class="project-marker" aria-hidden="true"></span><span class="project-name">' + esc(item.title) +
      '</span><span class="project-category">' + domains[item.domain].name + '</span>';
    if (item.casePage) {
      return '<article ' + row + '><a class="project-case-link" href="' + path(projectPath(item)) + '">' + title +
        '<span class="project-plus" aria-hidden="true">↗</span></a></article>';
    }
    const repository = item.repositoryUrl ?? (item.storeStatus || item.domain !== 'interactive' ? null : 'https://github.com/sion-rgb/' + item.id);
    const links = [
      item.sourceAnchor && link(path(anchorPath(item.sourceAnchor)),'資料來源 ↗'),
      item.link && external(item.link,item.linkLabel),
      repository && external(repository,item.repositoryLabel ?? 'GitHub'),
      item.demo && external(item.demo,'開啟體驗'),
      ...(item.links ?? []).map(({label,url})=>external(url,label))
    ].filter(Boolean).join('');
    const thumb = item.image && (item.stillImage
      ? '<picture><source media="(prefers-reduced-motion: reduce)" srcset="' + asset(item.stillImage) + '">' + img(item.image,item.alt,800,500,'loading="lazy"') + '</picture>'
      : img(item.image,item.alt ?? item.title,800,500,'loading="lazy"'));
    return '<details ' + row + '><summary>' + title +
      '<span class="project-plus" aria-hidden="true">＋</span></summary><div class="project-detail' + (thumb?'':' no-thumbnail') + '">' +
      (thumb || '') + '<div><p class="project-description">' + esc(item.description) + '</p>' +
      (item.image ? '<p class="project-image-source">' + esc(item.imageSource) + '</p>' : '') +
      (item.storeStatus ? '<p class="project-store-status">' + esc(item.storeStatus) + '</p>' : '') +
      '<div class="project-card-links">' + links + '</div></div></div></details>';
  }).join('');

  const reel = creativeWorks.map(item => '<article class="creative-case"><div class="case-copy"><h3>' + esc(item.title) +
    '</h3><a class="case-button" href="' + path(projectPath(item)) + '">作品詳情 ↗</a></div>' +
    '<button type="button" class="creative-image-button" data-work="' + item.id + '" aria-label="放大 ' +
    esc(item.title) + ' 展品圖片">' + img(item.image,item.alt,800,516,'loading="lazy"') + '<span class="image-view-label" aria-hidden="true">＋</span></button></article>').join('');

  const timeline = experience.map(item => '<article class="timeline-entry"><p class="timeline-date">' + esc(item.date) + '</p><div><h3>' + esc(item.company) +
    '</h3><p class="timeline-title">' + esc(item.cn) + '</p><p class="timeline-description">' + esc(item.description) + '</p>' +
    (item.project ? link(path(projectPath(projectById(item.project))),'查看作品 ↗','class="text-link"') : '') + '</div></article>').join('');

  const url = profile.personUrl;
  const canonical = url;
  const metadata = {
    home: [profile.title,profile.description,'assets/social-cover-2027.jpg','Sion Ng Creative Workbench 2027'],
    works: ['作品索引｜Sion Ng',portfolioEntries.length+' 件數碼增長、創意製作及 AI 互動作品，附案例、公開版本及展示連結。','assets/social-cover-2027.jpg','Sion Ng Creative Workbench'],
    mochi: ['Mochi Stage 3.0.4｜Sion Ng',mochi.summary,'assets/'+mochi.poster,mochi.posterAlt],
    union: [union.title+' 內容增長案例｜Sion Ng',union.caseIntro,'assets/union-video.jpg','Union Design HK 訪問影片'],
    profile: ['關於與履歷｜Sion Ng',profile.bio,'assets/sion-portrait.jpg','Sion Ng 個人肖像'],
    workbench: ['互動工作台｜Sion Ng','探索創作工作台、侘寂石庭、包浩斯工業與 RAI 粵語導賞博物館。','assets/social-cover-2027.jpg','Sion Ng Creative Workbench']
  };
  const [title,description,cover,coverAlt] = metadata[page];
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
      { '@type':'CreativeWork',name:projectById('victoria-harbour-walk').title,url:projectById('victoria-harbour-walk').demo,creator:{'@id':url+'#person'} }
    ]
  };
  const social = url + cover;
  const meta = [
    '<title>'+esc(title)+'</title><meta name="description" content="'+esc(description)+'">',
    '<link rel="canonical" href="'+canonical+'"><meta property="og:type" content="website"><meta property="og:locale" content="zh_HK">',
    '<meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(description)+'">',
    '<meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+social+'"><meta property="og:image:alt" content="'+esc(coverAlt)+'">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+esc(title)+'">',
    '<meta name="twitter:description" content="'+esc(description)+'"><meta name="twitter:image" content="'+social+'">',
    '<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>'
  ].join('\n  ');

  const pageHeader = '<a class="skip-link" href="#main">跳到主要內容</a><header class="folio-header"><div class="folio-shell folio-header-inner">' +
    '<a class="folio-wordmark" href="' + base + '" aria-label="Sion Ng 首頁">SION <span aria-hidden="true">✳</span></a>' +
    '<nav aria-label="主要導覽">' + link(path(pages.works),'作品') + link(path(pages.workbench),'3D 工作台') +
    '</nav></div></header>';
  const pageFooter = '<footer id="contact" class="folio-footer"><div class="folio-shell folio-footer-inner">' +
    '<div><h2>聯絡我 <span lang="en">Contact</span></h2>' + link('mailto:' + profile.email,profile.email) +
    '</div><nav aria-label="聯絡連結">' + external(profile.sameAs[1],'LinkedIn') + external('https://wa.me/85265006072','WhatsApp') +
    external(profile.sameAs[0],'GitHub') + external(profile.sameAs[2],'YouTube') + '</nav></div></footer>';
  const footer = page === 'home' ? pageFooter : '<footer class="folio-footer"><nav class="folio-shell folio-footer-links" aria-label="頁尾導覽">' +
    (page === 'profile' ? '' : link(path(pages.profile),'關於與履歷')) + link(path('#contact'),'聯絡 Sion') + '</nav></footer>';

  return {
    meta,hero,highlights,caseStudy,index,reel,timeline,pageHeader,pageFooter:footer,
    ...Object.fromEntries(Object.entries(pages).map(([name,dir])=>[name+'Path',path(pageAnchors[name])])),
    contactPath:path('#contact'),
    selectedPath:path('#selected'),
    sourcesPath:path(anchorPath('sources')),
    metricTop:stat(unionMetrics[0],0),
    metricNext:unionMetrics.slice(1).map((metric,i)=>'<div>'+stat(metric,i+1)+'</div>').join(''),
    metricSource:esc(unionMetricSource),
    unionTitle:esc(union.title),
    unionIntro:esc(union.caseIntro),
    unionVideo:external(union.video,'觀看訪談'),
    bio:'<p>' + esc(profile.bio) + '</p><p class="bio-en" lang="en">' + esc(profile.bioEn) + '</p>',
    strengths:profile.strengths.map(item=>'<li>' + esc(item) + '</li>').join(''),
    languages:esc(profile.languages.join(' · ')),
    education:profile.education.map(({school,award,years})=>'<p><strong>' + esc(school) + '</strong><br>' + esc(award) + ' · ' + esc(years) + '</p>').join(''),
    cv:path(profile.cv),portfolio:path(profile.portfolio),
    filters:Object.entries(domains).map(([id,{name,en}])=>'<button type="button" data-filter="' + id + '" aria-pressed="false">' + name + '<small lang="en">' + esc(en) + '</small></button>').join(''),
    count:String(portfolioEntries.length),
    manifestPath:path('sources.json'),
    exhibitTabs:exhibitPreviews.map(({id},i)=>'<button type="button" data-feature="' + id + '" aria-pressed="' + (i===0) + '">' + esc(projectById(id).title) + '</button>').join(''),
    defaultFeature:renderFeature(exhibitPreviews[0].id,base)
  };
}


export function renderFeature(id, base) {
  const item = projectById(id);
  const exhibit = exhibitPreviews.find(preview => preview.id === id);
  return '<article class="feature-layout" data-project="' + item.id + '"><div class="feature-image">' +
    '<img src="' + base + 'assets/' + (exhibit.image ?? item.image) + '" alt="' + esc(exhibit.alt ?? item.alt) + '" width="800" height="485" loading="lazy">' +
    '</div><div class="feature-copy"><h3>' + esc(item.title) + '</h3>' +
    '<div class="feature-links"><a href="' + projectPath(item) +
    '">查看作品 ↗</a></div></div></article>';
}
