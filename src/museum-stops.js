import { mochi } from './portfolio-profile.js';
import { projects } from './data.js';

const harbour = projects.find(project => project.id === 'victoria-harbour-walk');

// The guide's Cantonese script also serves as the visible transcript.
export const museumMediaRevision = 'portfolio-2027';
export const museumStops = [
  {
    title: '相遇，在香港',
    english: 'The portrait',
    short: '序 · 香港',
    image: 'sion-portrait.jpg',
    caption: 'Sion Ng 個人肖像',
    credit: 'Sion Ng・個人作品集',
    pose: 'welcome',
    target: 'about',
    link: '認識 Sion',
    words:
      '你好呀，我係 RAI。你面前呢張相，就係 Sion。佢喺香港做多媒體創作超過十三年。如果你想認識佢，我想由一張相講起，再帶你睇吓，相機點樣一路帶佢行到互動設計。'
  },
  {
    title: '攝影教識佢點睇',
    english: 'Learning to see',
    short: '攝影',
    image: 'studio-film.jpg',
    caption: '食物攝影教學影片',
    credit: 'Raymond Wong Studio・合作紀錄',
    pose: 'present',
    target: 'experience',
    link: '睇學歷與經歷',
    words:
      '你睇呢個食物攝影畫面。Sion 做攝影助理嗰陣，要留意光落喺邊、鏡頭入面留幾多空間。佢喺香港知專設計學院讀視覺傳意，之後取得伯明翰城市大學視覺傳達攝影榮譽學士學位。'
  },
  {
    title: '一個空間，一條片',
    english: 'Inside a story',
    short: '空間',
    image: 'union-video.jpg',
    caption: '室內設計訪問影片',
    credit: 'Union Design HK・頻道內容',
    pose: 'reflect',
    target: 'impact',
    link: '睇 Union 頻道紀錄',
    words:
      '企喺呢幅訪問畫面前面，你會先留意間屋，定係講故事嘅人？Sion 喺 Union Design HK 擔任多媒體部門主管，工作由剪接影片，一直延伸到頻道、網站同搜尋內容。同一個空間，佢要諗點樣講畀唔同觀眾聽。'
  },
  {
    title: '設計一條閱讀路線',
    english: 'Reading the interface',
    short: '介面',
    image: 'figma-design.jpg',
    caption: '金融服務網頁及手機介面',
    credit: 'Money Plaza・Figma 設計',
    pose: 'present',
    target: 'process',
    link: '探索創作流程',
    words:
      '望吓畫框入面嘅手機介面。Sion 喺 Money Plaza 做數碼行銷時，用 Figma 整理介面同推廣頁面。佢要諗嘅，係你第一眼睇到乜，下一步又會撳邊度。到咗 Cell Medical Beauty，呢種帶住觀眾睇嘅方法，就用咗喺品牌動畫同短片度。'
  },
  {
    title: '行入自己做嘅世界',
    english: 'A playable garden',
    short: '遊戲',
    image: 'sakura-hanami-night.webp',
    caption: 'Sakura Walk 花見篇・月夜開場',
    credit: 'Sion Ng・遊戲畫面',
    pose: 'present',
    target: 'projects',
    link: '探索互動作品',
    words:
      '你面前呢條櫻花小路，係 Sion 用 Three.js 做嘅 Sakura Walk。你可以轉視點、睇日夜變化，自己決定行幾快。由一段剪好嘅影片，到一個由你控制節奏嘅世界，呢個就係佢探索互動開發嘅方向。'
  },
  {
    title: harbour.title,
    english: 'Victoria Harbour',
    short: '維港',
    image: 'harbour-walk-night.webp',
    caption: '維港漫步・星光大道夜景',
    credit: 'Sion Ng・互動畫面。地圖與夜景照片來源見作品頁。',
    pose: 'reflect',
    url: harbour.demo,
    link: '去星光大道夜遊',
    words:
      '你睇，呢度係星光大道，係 Sion 做嘅《維港漫步》。你可以由尖東沿住海旁行，經過文化中心同鐘樓，去到天星碼頭。想慢慢睇，就撳自動漫步。日頭、黃昏同夜晚都可以轉。撳下面個連結，就可以喺星光大道開始夜遊。'
  },
  {
    title: '從剪接枱到展廳',
    english: 'The working archive',
    short: '經歷',
    image: 'cell-motion.jpg',
    caption: '品牌動態與社交內容',
    credit: 'Cell Medical Beauty・多媒體製作',
    pose: 'present',
    target: 'experience',
    link: '翻閱完整履歷',
    words:
      '由攝影助理、平面設計同資訊科技支援，到行銷企劃、數碼行銷經理、多媒體編輯，再到帶領多媒體部門，你可以喺下面嘅履歷逐段睇。Sion 用過 Photoshop、Premiere、After Effects 同 WordPress，亦會用 AI 協助製作，再親自揀畫面同執細節。'
  },
  {
    title: mochi.title,
    english: 'Mochi Stage 3.0.4',
    subtitle: mochi.english,
    short: 'Mochi',
    image: mochi.image,
    caption: 'Mochi Stage 3.0.4・雙主持實機畫面',
    credit: 'Sion Ng・公開示範畫面與原創 BOB 微縮舞台',
    model: 'mochi/stage.glb',
    pose: 'present',
    target: 'mochi',
    link: '查看 Mochi 案例與 Demo',
    words: "你睇，呢個係 Sion 自己構思嘅 Mochi Stage。佢同人工智能合作，整咗呢間虛擬製片室。兩把聲分開分析，兩個主持就可以各自對嘴。鏡頭會跟住發言嗰位，亦可以喺時間軸度改。呢個微縮舞台係用 BOB 整嘅。上面係實機畫面。依家可以睇示範，軟件仲開發緊。"
  },
  {
    title: '下一件作品',
    english: 'An open invitation',
    short: '後記',
    image: 'picopals.jpg',
    caption: 'PicoPals 8-Bit・虛擬寵物',
    credit: 'Sion Ng・GitHub 專案畫面',
    pose: 'welcome',
    target: 'contact',
    link: '聯絡 Sion',
    words:
      '最後望多眼呢隻八位元小寵物。由替人影一張相，到寫一個可以陪住人嘅小程式，Sion 一直都想知，作品去到人手上會點樣被使用。多謝你陪我行完。如果你有個想一齊做嘅點子，可以喺聯絡區直接搵佢。'
  }
];
