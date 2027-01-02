export const profile = {
  name: 'Sion Ng',
  alternateName: 'Ng Kwok Wah',
  title: 'Sion Ng — Digital Marketing, Multimedia & AI Solutions',
  positioning: '以影音和搜尋策略推廣品牌，用 AI 簡化製作。',
  discipline: 'Digital Marketing, Multimedia & AI Solutions',
  description: 'Sion Ng 香港作品集 2027。結合數碼增長、品牌影音及 AI 解決方案，展示 Mochi Stage、維港漫步 V5、Union Design HK 與本機影音工具。',
  bio: '我從攝影棚走進數碼行銷，先後為金融、美容及室內設計品牌製作內容。帶領多媒體團隊後，我開始把剪接、字幕和導播工作裏反覆遇到的問題，做成可以在本機測試的工具。',
  bioEn: 'Hong Kong multimedia lead with a background in photography, digital campaigns and local AI production tools.',
  company: 'Union Design HK',
  roleCn: '多媒體部門主管',
  roleEn: 'Head of Multimedia Department',
  roleSince: '2023.09',
  strengths: ['內容策略與搜尋優化','攝影、影片及動態視覺','AI 輔助製片與互動開發'],
  languages: ['廣東話','普通話','英語'],
  education: [
    { school:'Birmingham City University', award:'BA (Hons), Visual Communication (Photography)', years:'2016–2017' },
    { school:'Hong Kong Design Institute', award:'Higher Diploma, Visual Communication (Photography)', years:'2012–2014' }
  ],
  cv: 'documents/Sion_Ng_CV.pdf',
  portfolio: 'documents/Sion_Ng_Visual_Portfolio.pdf',
  personUrl: 'https://sion-rgb.github.io/sion-portfolio/',
  email: 'sion@live.hk',
  sameAs: ['https://github.com/sion-rgb', 'https://www.linkedin.com/in/sionbarzahd/', 'https://www.youtube.com/user/loverhappy']
};

const mochiTitle = 'Mochi Stage';
const mochiDescriptor = 'AI 音訊驅動虛擬舞台與雙主持製片工作室';

export const mochi = {
  id: 'mochi-stage',
  title: mochiTitle,
  descriptor: mochiDescriptor,
  fullTitle: mochiTitle + '｜' + mochiDescriptor,
  english: 'Audio-driven virtual production studio',
  version: '3.0.4',
  status: '開發中／公開展示，尚未公開軟件下載',
  video: '7AokYQL1gW0',
  date: '2027-01-01',
  image: 'mochi/demo.webp',
  poster: 'mochi/demo-stage.webp',
  posterAlt: 'Mochi Stage 的雙主持虛擬舞台實測畫面',
  imageSource: 'Sion Ng · 3.0.4 七場螢幕示範輸出畫面',
  alt: 'Mochi Stage 3.0.4 廣播台成片，兩位虛擬主持坐在投影幕前',
  summary: '雙主持錄音自動對嘴，七個場景完成試片。',
  sections: [
    { id:'challenge', title:'挑戰', en:'Challenge', body:'雙主持訪談要逐句對嘴、切鏡和對字幕。修改台詞後，這些步驟往往要重做。' },
    { id:'solution', title:'方案', en:'Approach', body:'兩條聲軌獨立分析，分別驅動主持嘴型，導播按講者轉鏡。修改錄音後可在同一工程續編。' },
    { id:'results', title:'實測成果', en:'Validation', body:'3.0.4 通過七個場地的 14 組螢幕開關、兩份工程重開及 MCP 螢幕控制驗收。七場示範均以 1080p、30 fps H.264／AAC MP4 輸出並通過全片解碼。' },
    { id:'limits', title:'限制與下一步', en:'Limits & next steps', body:'相近聲線、噪音和疊聲仍需人工覆核。早期長片測試使用 30 分鐘 720p 素材，下一輪驗證實體收音及 30 分鐘 4K 輸出。' }
  ],
  history: [
    ['2.1', '保留獨立舊版作基準，58 份原檔校驗一致。'],
    ['3.0.0', '改採獨立分軌分析。驗證透明 VP9 WebM、SRT／VTT、桌面 CLI 與 MCP。'],
    ['3.0.1–3.0.2', '增加黑禮服搭檔，修訂身形、站姿與近鏡構圖。'],
    ['3.0.3', '擴充場地和有聲投影，新增自由鏡頭。'],
    ['3.0.4', '新增各場地個別儲存螢幕狀態。']
  ],
  flow: [
    ['audio','輸入','A／B 聲軌可分開匯入，方便校對每位主持的錄音。'],
    ['analyse','分析','可覆核講者、疊聲和時間定位。'],
    ['viseme','嘴型','兩組 Viseme 可分別修訂，並可選用 12 位角色。'],
    ['stage','舞台','八軌時間軸共用自動導播、自由鏡頭和特寫。場地螢幕支援簡報、圖片和有聲影片。'],
    ['export','輸出','匯出 SRT 字幕及 MP4 成片。透明 WebM 的驗收版本見開發歷程。']
  ],
  gallery: [
    { image:'timeline.webp', title:'真實製作室｜雙軌波形與八軌時間軸', width:1280, height:778 },
    { image:'seven-venues.webp', title:'3.0.4 實測｜七個場地的輸出分鏡', width:836, height:948 },
    { image:'twelve-characters.webp', title:'3.0 系列實機｜十二位角色近鏡', width:1280, height:540 }
  ]
};

export const unionMetrics = [
  { number:2.7, unit:'M', prefix:'', label:'總觀看次數', accessible:'270 萬總觀看次數' },
  { number:86.2, unit:'K', prefix:'', label:'總觀看時數', accessible:'8.62 萬總觀看時數' },
  { number:40.4, unit:'K', prefix:'+', label:'訂閱增長', accessible:'增加 4.04 萬訂閱人數' }
];
export const unionMetricSource = '來源為最新可核實履歷所載的 Union Design HK 頻道維護期間 YouTube 後台歷史紀錄。履歷未載統計起訖日。數字只反映當時的頻道表現。';
export const union = {
  id: 'union',
  title: profile.company,
  summary: '把室內設計訪談剪成影片，再整理成搜尋文章。',
  caseIntro: '剪接室內設計訪談、維護 YouTube 頻道，並將訪談內容延伸為 SEO 文章與 WordPress 網站內容。',
  video: 'https://youtu.be/V0gkfnuA3HE'
};

export const domains = {
  growth: { name:'數碼增長', en:'Digital Growth' },
  creative: { name:'創意製作', en:'Creative Production' },
  interactive: { name:'AI 與互動解決方案', en:'AI & Interactive Solutions' }
};
