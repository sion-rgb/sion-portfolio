import { mochi, profile, unionMetrics } from './portfolio-profile.js';

export const creativeWorks = [
  { id: 'union', category: 'CONTENT STRATEGY / VIDEO', title: '把空間故事，變成品牌內容。', client: 'Union Design HK', image: 'union-video.jpg', alt: 'Union Design HK 訪問影片的作品集截圖', description: '在多媒體部門主管任內，負責 YouTube 內容、影片剪輯、網站內容與 SEO 文章，並參與推廣頁面內容及視覺製作。', role: '頻道維護 · 影像製作 · SEO 內容 · WordPress', link: 'https://youtu.be/V0gkfnuA3HE', linkLabel: '查看原始影片', source: 'Visual Portfolio，第 2 頁' },
  { id: 'figma', category: 'UI / UX / DIGITAL MARKETING', title: '從使用流程，到內容轉化。', client: 'Money Plaza (Hong Kong) Limited', image: 'figma-design.jpg', alt: 'Money Plaza 的 Figma 網頁及手機介面設計作品', description: '結合金融服務的數碼行銷需求，參與 UI／UX 設計、SEO 文章、Landing Page 規劃與推廣內容製作。圖中為作品集收錄的 Figma 介面設計。', role: 'Figma 介面設計 · SEO · Landing Page · 行銷內容', link: 'https://www.youtube.com/watch?v=G3AnItEzVv4', linkLabel: '查看影音作品', source: 'Visual Portfolio，第 4–6 頁' },
  { id: 'cell', category: 'MOTION / BRAND CONTENT', title: '讓品牌，在動態中被記住。', client: 'Cell Medical Beauty', image: 'cell-motion.jpg', alt: 'Cell Medical Beauty 社交媒體動畫的作品集圖片', description: '製作醫學美容品牌的平面視覺、社交媒體動畫及影音素材，配合不同平台規劃內容與後期製作。', role: 'Motion Graphics · 社交內容 · 影音後期', link: 'https://youtube.com/shorts/mCuYoCHadlU', linkLabel: '查看動畫作品', source: 'Visual Portfolio，第 3–4 頁' },
  { id: 'studio', category: 'PHOTOGRAPHY / FILM', title: '以鏡頭，留下真實的細節。', client: 'Raymond Wong Studio · 合作紀錄', image: 'studio-film.jpg', alt: 'Raymond Wong Studio 食物攝影教學影片的作品集圖片', description: '於攝影助理及合作製作期間參與拍攝、記錄與影片製作。作品集亦收錄 Pegasus Studio HK、HQ Hair Therapy 與畢業攝影作品。', role: '攝影協作 · 記錄拍攝 · 影片製作', link: 'https://www.youtube.com/watch?v=1qILJE3MsP0', linkLabel: '查看教學影片', source: 'Visual Portfolio，第 7–12 頁' }
];

export const projects = [
  { id:mochi.id, title:mochi.title, subtitle:mochi.english, category:'tools', image:mochi.image, imageSource:mochi.imageSource, alt:mochi.alt, description:mochi.summary, tags:['音訊分析','虛擬製片','本機工作流'], caseUrl:'#mochi', storeStatus:mochi.status, version:mochi.version },
  { id:'sakura-walk', title:'Sakura Walk', subtitle:'在櫻花下，慢一點。', category:'games', image:'sakura-hanami-night.webp', imageSource:'Sion Ng 提供 · 花見篇月夜畫面', alt:'Sakura Walk 月夜開場，Haruka 和 Walker 站在櫻花大道與朱橋旁', description:'Three.js 櫻花陪伴散步體驗。花見篇加入河畔朱橋、涼亭和水面倒影，也更新了兩位角色的面貌與髮型。可自由切換第一／第三人稱、日夜氛圍及畫質。', tags:['Three.js','TypeScript','WebGL'], demo:'https://sion-rgb.github.io/sakura-walk/' },
  { id:'victoria-harbour-walk', title:'維港漫步 V5', subtitle:'沿海旁，由尖東行到天星碼頭。', category:'games', image:'harbour-walk-night.webp', imageSource:'Sion Ng 提供 · 星光大道夜景', alt:'維港漫步的星光大道夜景，海濱步道、街燈與港島天際線', description:'15 站 Three.js 海濱漫步體驗。V5 加入自由探索、粵語與英語導賞、雙語字幕與相機取景。可由尖東沿星光大道、文化中心和鐘樓走到天星碼頭。', tags:['Three.js','香港','互動漫步'], demo:'https://sion-rgb.github.io/victoria-harbour-walk/?stop=9&time=night&walk=free', version:'V5', stops:15 },
  { id:'meilin-desktop-pet', title:'莓鈴桌面寵物', subtitle:'在桌面上，陪你打個招呼。', category:'games', image:'meilin-hello.gif', stillImage:'meilin-still.webp', imageSource:'莓鈴桌面寵物 GitHub 原始動畫', alt:'莓鈴桌面寵物揮手動畫', description:'Windows 桌面草莓少女寵物，會揮手、害羞、跳舞、散步和小睡，也會以日語回應觸碰與拖動。語音、音效和動畫均隨 Windows 版本提供。', tags:['Windows','Desktop Pet','Animation'], links:[{label:'下載 Windows 版',url:'https://github.com/sion-rgb/meilin-desktop-pet/releases/tag/v1.2.0'}] },
  { id:'auralis-player', title:'Auralis 影音播放器', subtitle:'隨身影音，按自己的節奏播放。', category:'tools', image:'auralis-android-full.png', imageSource:'Auralis Android Full 版公開 README 畫面', alt:'Auralis Android Full 版播放器介面', description:'跨裝置影音播放器，提供 Windows 1.0 及 Android Lite／Full 1.1 預覽版。Android 支援本機檔案、播放清單、字幕、音軌與倍速；1.1 預覽版以官方播放器處理相容的 YouTube／YouTube Music 單曲連結。網站播放仍受各服務限制。Windows 已提供編譯版下載，原始碼尚未公開。', tags:['Windows／Android','Media3／mpv','影音播放'], repositoryUrl:'https://github.com/sion-rgb/auralis-android', repositoryLabel:'Android 專案', links:[{label:'Android 1.1 預覽下載',url:'https://github.com/sion-rgb/auralis-android/releases/tag/v1.1.0-preview.2'},{label:'Windows 1.0 下載',url:'https://github.com/sion-rgb/auralis-windows/releases/tag/v1.0.0'}] },
  { id:'tactical-slash', title:'Tactical Slash', subtitle:'在方格之間，思考下一步。', category:'games', initials:'TS', color:'clay', description:'Godot 4 製作的 3D 回合制戰術 RPG，結合劍士、弓箭手、牧師與職業行動。', tags:['Godot 4','GDScript','3D RPG'], demo:'https://sion-rgb.github.io/tactical-slash/' },
  { id:'picopals-8bit', title:'PicoPals 8-Bit', subtitle:'口袋裡的一個小世界。', category:'games', image:'picopals.jpg', imageSource:'GitHub README 畫面', description:'原創 8-bit 虛擬寵物 PWA，包含離線遊玩、進化及小遊戲。', tags:['TypeScript','PWA','Pixel Art'], demo:'https://sion-rgb.github.io/picopals-8bit/' },
  { id:'pixel-quickcut', title:'Pixel QuickCut', subtitle:'在手機上，跟著節奏剪輯。', category:'tools', image:'pixel-quickcut.jpg', imageSource:'GitHub README 畫面', description:'Android 觸控影音編輯器，結合本機節拍分析與原生 Media3 輸出。', tags:['Kotlin','Android','Media3'] },
  { id:'8bit-life-simulator', title:'8-Bit Life Simulator', subtitle:'讓每一段人生，都有可能。', category:'games', initials:'8B', color:'clay', description:'離線程序生成的 8-bit 人生模擬遊戲，從香港、古代中國到修仙與未來世界。', tags:['TypeScript','Offline','Simulation'], demo:'https://sion-rgb.github.io/8bit-life-simulator/' },
  { id:'daily-bible-app', title:'每日聖經靈修', subtitle:'給每天一點安靜的空間。', category:'content', initials:'每日', color:'sage', description:'繁體中文聖經靈修應用，提供閱讀及日常靈修內容。', tags:['Traditional Chinese','Devotional'], demo:'https://sion-rgb.github.io/daily-bible-app/' },
  { id:'bencao-neijing-tiaoyang', title:'本草內經・體質調養', subtitle:'把經典知識，帶進日常。', category:'content', initials:'本草', color:'sage', description:'手機優先的繁體中文 PWA，整理傳統中醫體質、經典知識與養生教育內容。', tags:['TypeScript','PWA','Education'], demo:'https://sion-rgb.github.io/bencao-neijing-tiaoyang/' },
  { id:'sakura-sprint', title:'月白花徑 · Sakura Sprint', subtitle:'月光中的角色與互動探索。', category:'games', image:'sakura-sprint.jpg', imageSource:'GitHub README 角色檢視', description:'月光櫻花 3D 跑步遊戲及角色檢視專案。公開 README 保留模型修復歷程，整體美術還原狀態為 PARTIAL。', tags:['3D','Character','Prototype'] },
  { id:'starlight-arena-prototype', title:'Starlight Arena', subtitle:'即時互動的一次試驗。', category:'games', initials:'SA', color:'sand', description:'以 TypeScript 製作的瀏覽器競技場原型，探索操作、戰鬥及互動體驗。', tags:['TypeScript','Web','Prototype'], demo:'https://sion-rgb.github.io/starlight-arena-prototype/' },
  { id:'pixel-media-toolbox', title:'Pixel Media Toolbox', version:'1.5.0', subtitle:'為日常影音工作準備的 Windows 工具組。', category:'tools', initials:'PX', color:'sage', description:'Windows 多媒體工具組，涵蓋影音轉換、Edit Studio、字幕、PDF 與 OCR，並提供本機素材處理流程。GitHub 已公開專案及 1.5.0 Windows 版本。', tags:['Windows','影音工具','本機處理'], links:[{label:'下載 1.5.0',url:'https://github.com/sion-rgb/pixel-media-toolbox/releases/tag/v1.5.0'}] },
  { id:'canto-suite', title:'Canto Suite', subtitle:'為粵語會議與錄音整理而設。', category:'tools', initials:'粵', color:'clay', description:'粵語語音工具組，包括 Android 會議錄音與轉錄工具 CantoMeet，以及 Windows 媒體轉文字與字幕工具 CantoTranscribe；可使用本機模型處理內容。GitHub 提供預覽版本。', tags:['Windows／Android','Cantonese','轉錄'], links:[{label:'下載預覽版',url:'https://github.com/sion-rgb/canto-suite/releases/tag/v0.1.0-rc5'}] },
  { id:'auto-publisher', title:'AI Content Publisher', subtitle:'從素材審閱，到內容排程。', category:'tools', initials:'AP', color:'sand', description:'Windows AI 內容發布工作流程，涵蓋素材審閱、依據來源整理草稿、帳號連接與發布排程。GitHub 提供 Windows 預覽版；第三方服務連接須自行設定並受各平台規則限制。', tags:['Windows','AI workflow','Publishing'], links:[{label:'下載預覽版',url:'https://github.com/sion-rgb/auto-publisher/releases/tag/v0.1.0'}] },
  { id:'tidal-odyssey', title:'Pelagic · 潮汐之境', subtitle:'從白沙灘潛入珊瑚海，再穿越雲層。', category:'games', initials:'潮', color:'sage', description:'以 Three.js、Vite、TypeScript 與 GSAP 製作的一鏡到底互動旅程，從熱帶海灘潛入珊瑚海，穿過海面與雲層俯瞰海島。', tags:['Three.js','GSAP','互動旅程'], repositoryUrl:'https://github.com/sion-rgb/tidal-odyssey', demo:'https://sion-rgb.github.io/tidal-odyssey/' },
  { id:'roadster-rocket-lab', title:'Roadster / Rocket Lab', subtitle:'從沿海公路，駛向火箭飛行測試場。', category:'games', initials:'RR', color:'clay', description:'非官方 Tesla Roadster Rocket Edition 風格的 3D 概念展示與沿海駕駛／飛行沙盒，包含展示環繞、道路駕駛及 Rocket 飛行模式。', tags:['Three.js','Rapier Physics','GSAP'], repositoryUrl:'https://github.com/sion-rgb/roadster-rocket-lab', repositoryLabel:'GitHub 專案', demo:'https://sion-rgb.github.io/roadster-rocket-lab/' }
];

export const experience = [
  { date:profile.roleSince+' 起 · 依履歷', company:profile.company, title:profile.roleEn, cn:profile.roleCn, description:'負責 YouTube 頻道、網站及社交媒體內容；結合 SEO 文章、影片製作與 AI 輔助工作流。' },
  { date:'2023.02 — 2023.08', company:'Cell Medical Beauty', title:'Multimedia Editor', cn:'多媒體編輯', description:'製作品牌平面視覺、社交媒體動畫與短影音，協調拍攝及後期內容。' },
  { date:'2020.04 — 2023.02', company:'Money Plaza (Hong Kong) Limited', title:'Digital Marketing Manager', cn:'數碼行銷經理', description:'負責 SEO、Google Ads、Landing Page 及金融服務推廣影音。' },
  { date:'2017.07 — 2020.02', company:'HQ Hair Therapy', title:'Marketing Accountant & Specialist', cn:'行銷企劃與素材製作', description:'涵蓋社群經營、SEO 文章、EDM、平面設計、影片拍攝及網頁介面。' },
  { date:'2015.01 — 2017.07', company:'Ming Tat Hong Hardware Supplier Co., Ltd.', title:'Senior Graphic Designer & IT Support', cn:'高級平面設計師兼 IT 支援', description:'企業視覺、B2B 產品型錄及商業產品攝影，兼顧官網與 Alibaba 後台管理。2016.08 起轉兼職。' },
  { date:'2013 — 2016 · 兼職', company:'Raymond Wong Studio', title:'Photographic Assistant', cn:'攝影助理', description:'攝影協作、拍攝記錄與製作支援。資料來源：Visual Portfolio。' }
];

// Published portfolio entries and their secondary technical categories.
const additionalWorks = [
  { id:'search-ready-portfolio', domain:'growth', title:'Sion Portfolio｜搜尋與資料可讀性',
    subtitle:'SEO / GEO 技術案例', description:'把作品摘要與履歷內容預先輸出成 HTML，配合 Person／CreativeWork 結構化資料、canonical、sitemap 與公開來源。可驗證頁面與資料格式，搜尋曝光及生成式搜尋引用有待觀察。',
    tags:['SEO','GEO','Schema.org'], sourceUrl:'#sources' },
  { id:'hitokuchi-no-jiyuu', domain:'creative', title:'ひとくちの自由', subtitle:'AI 輔助短片 · 日語與繁中字幕',
    description:'以雨天一人用餐為主題，結合 AI 輔助創作、HyperFrames 影像編排與雙語字幕，公開於 Sion 的 YouTube 頻道。',
    tags:['短片','HyperFrames','雙語字幕'], link:'https://youtu.be/GdTUfYc4dDc', linkLabel:'觀看公開短片' }
];

export const portfolioEntries = [
  ...creativeWorks.map(work => ({
    ...work, domain: ['union','figma'].includes(work.id) ? 'growth' : 'creative',
    subtitle: work.client, tags: work.role.split(' · '), imageSource: work.source,
    caseUrl: work.id === 'union' ? '#impact' : null
  })),
  ...additionalWorks,
  ...projects.map(project => ({ ...project, domain:'interactive' }))
];

const harbourProject = projects.find(project => project.id === 'victoria-harbour-walk');
const pixelProject = projects.find(project => project.id === 'pixel-media-toolbox');
export const featuredWorks = [
  { id:'mochi-stage', href:'#mochi', proof:mochi.version+' · 七場螢幕 14 組實測', en:'Virtual Production' },
  { id:'victoria-harbour-walk', href:'#project-victoria-harbour-walk', proof:harbourProject.stops+' 站 · 粵英導賞', en:'Interactive Experience' },
  { id:'union', href:'#impact', proof:unionMetrics[0].number+unionMetrics[0].unit+' 頻道歷史觀看', en:'Digital Growth' },
  { id:'pixel-media-toolbox', href:'#project-pixel-media-toolbox', proof:'Windows '+pixelProject.version+' 公開發佈', en:'Local Media Tools' }
];

export const experimentNotes = {
  'mochi-stage': {
    title:'用舞台模型說明訊號走向',
    note:'兩支咪對應兩路輸入，控制台和投影幕分別代表剪接與舞台輸出。側面可以同時看到收音、轉鏡和畫面回放的位置。',
    image:'mochi/mochi-stage-side.webp', alt:'BOB 微縮舞台側面，兩支咪高峰與控制台分布於投影幕前'
  },
  'victoria-harbour-walk': {
    title:'以地標定位長路線',
    note:'沿途以星光大道、鐘樓和碼頭作為方向提示。探索時可先選地標，再決定跟隨導賞還是自行走到下一處。'
  },
  'sakura-walk': {
    title:'用兩個視點看同行者',
    note:'第一身比較容易感受道路尺度，第三身則看得清兩人的距離和剪影。可以停在同一位置切換視點，看看同一畫面怎樣改變。'
  },
  'picopals-8bit': {
    title:'把長期養成拆成短互動',
    note:'餵食、查看狀態和小遊戲各成一個短回合。這讓玩家每次打開程式，都有一件可以立即做完的小事。'
  }
};
