export const profile = {
  name: 'Sion Ng',
  alternateName: 'Ng Kwok Wah',
  title: 'Sion Ng — Digital Marketing, Multimedia & AI Solutions',
  headline: ['讓創意成為成果，', '讓科技解決問題。'],
  description: 'Sion Ng 香港作品集。結合數碼增長、品牌影音及 AI 解決方案，展示 Mochi Stage、維港漫步 V5、Union Design HK 與本機影音工具。',
  bio: '我由攝影與視覺傳達入行，先後參與品牌影像、網站推廣及多媒體製作管理。現在也將日常製作遇到的問題，整理成可測試的本機工具。',
  bioEn: 'I started in photography and visual communication, then moved into brand production, website marketing and multimedia management. I also turn production problems into local tools I can test.',
  company: 'Union Design HK',
  roleCn: '多媒體部門主管',
  roleEn: 'Head of Multimedia Department',
  roleSince: '2023.09',
  roleSource: '最近可核實履歷記錄',
  cv: 'documents/Sion_Ng_CV.pdf',
  portfolio: 'documents/Sion_Ng_Visual_Portfolio.pdf',
  personUrl: 'https://sion-rgb.github.io/sion-portfolio/',
  email: 'sion@live.hk',
  sameAs: ['https://github.com/sion-rgb', 'https://www.linkedin.com/in/sionbarzahd/', 'https://www.youtube.com/user/loverhappy']
};

export const mochi = {
  id: 'mochi-stage',
  title: 'Mochi Stage',
  fullTitle: 'Mochi Stage｜AI 音訊驅動虛擬舞台與雙主持製片工作室',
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
  summary: '將錄音變成雙主持虛擬節目：自動對嘴、按講者切鏡、調整時間軸，再輸出影片。',
  sections: [
    { id:'challenge', title:'挑戰', en:'Challenge', body:'雙主持訪談要逐句調校嘴型、整理兩路聲音，再手工切鏡與對字幕。修改一段台詞，往往要回頭重做多個步驟。' },
    { id:'solution', title:'方案', en:'Approach', body:'我自主構思並與 AI 協作開發本機製片工具，把錄音分析、角色、鏡頭、投影和輸出放進同一個可保存的工程。操作者可以覆核講者、修改嘴型與分鏡。' },
    { id:'implementation', title:'實作', en:'Implementation', body:'A／B 聲軌獨立分析並驅動兩組 Viseme（視覺嘴型）。跟隨講者、可編輯的自動導播、自由鏡頭與角色特寫共用八軌時間軸。12 位角色可在 7 個場地演出，每場地可獨立開關螢幕，處理簡報、圖片與有聲影片投影。' },
    { id:'results', title:'成果', en:'Validation', body:'3.0.4 驗收覆蓋七個場地的 14 組螢幕開關狀態，另有兩份本機工程重開的記錄。七場示範以 1080p、30 fps 匯出 H.264／AAC MP4 並通過全片解碼。早期 3.0 另驗證透明 VP9 WebM、SRT／VTT、桌面 CLI 與 MCP；3.0.4 再核對 MCP 的螢幕控制。' },
    { id:'limits', title:'限制與下一步', en:'Limits & next steps', body:'混音中相近聲線、背景噪音及持續疊聲仍需人工覆核。早期 3.0 的長片續做測試以 30 分鐘 720p 素材進行。下一輪將用真實訪談驗證更多聲線、實體收音與分享設備，以及 30 分鐘 4K 輸出。' }
  ],
  history: [
    ['2.1', '保留獨立舊版作基準。原版檔案另存，驗收資料記錄 58 份基準檔案校驗一致。'],
    ['3.0.0', '獨立雙軌嘴型、八軌時間軸、封裝工程、字幕和分段 MP4／透明 WebM。'],
    ['3.0.1–3.0.2', '增加黑禮服搭檔至 12 位角色，調整身形、站姿與全身／近鏡構圖。'],
    ['3.0.3', '擴充至 7 場地，加入有聲投影、自由鏡頭及跟隨講者，驗收桌面 MP4。'],
    ['3.0.4', '各場地獨立儲存螢幕狀態，檢查 14 組開關與工程重開。']
  ],
  flow: [
    ['audio','兩路音訊','A／B 兩條錄音可獨立分析。'],
    ['analyse','辨識與分析','辨識講者及重疊段，再保留分人覆核。'],
    ['viseme','嘴型與角色','Viseme 曲線各自驅動角色嘴部。'],
    ['stage','舞台與鏡頭','時間軸協調鏡頭、字幕及影音投影。'],
    ['export','輸出影片','在本機保存工程，按需要輸出 MP4 或透明 WebM。']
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
export const unionMetricSource = '來源為最新可核實履歷所載的 Union Design HK 頻道維護期間 YouTube 後台歷史紀錄。履歷未載統計起訖日。';

export const domains = {
  growth: { name:'數碼增長', en:'Digital Growth' },
  creative: { name:'創意製作', en:'Creative Production' },
  interactive: { name:'AI 與互動解決方案', en:'AI & Interactive Solutions' }
};
