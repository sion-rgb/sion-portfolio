import { mochi } from './portfolio-profile.js';
import { projectById } from './data.js';

const harbour = projectById('victoria-harbour-walk');

// The guide's Cantonese script also serves as the visible transcript.
export const museumMediaRevision = 'portfolio-2027.1.2-mochi-minimax';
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
    words: '你好呀，我係 RAI。你面前呢張相，就係 Sion。'
  },
  {
    title: '攝影教識佢點睇',
    english: 'Learning to see',
    short: '攝影',
    project: 'studio',
    caption: '食物攝影教學影片',
    credit: 'Raymond Wong Studio・合作紀錄',
    pose: 'present',
    link: '睇攝影作品',
    words: '你睇呢個食物攝影畫面。Sion 做攝影助理嗰陣，要留意光落喺邊、鏡頭入面留幾多空間。'
  },
  {
    title: '一個空間，一條片',
    english: 'Inside a story',
    short: '空間',
    project: 'union',
    caption: '室內設計訪問影片',
    credit: 'Union Design HK・頻道內容',
    pose: 'reflect',
    link: '睇 Union 頻道紀錄',
    words: '企喺呢幅訪問畫面前面，你會先留意間屋，定係講故事嘅人？'
  },
  {
    title: '設計一條閱讀路線',
    english: 'Reading the interface',
    short: '介面',
    project: 'figma',
    caption: '金融服務網頁及手機介面',
    credit: 'Money Plaza・Figma 設計',
    pose: 'present',
    link: '睇介面設計作品',
    words: '望吓畫框入面嘅手機介面。佢要諗嘅，係你第一眼睇到乜，下一步又會撳邊度。'
  },
  {
    title: '行入自己做嘅世界',
    english: 'A playable garden',
    short: '遊戲',
    project: 'sakura-walk',
    caption: 'Sakura Walk 花見篇・月夜開場',
    credit: 'Sion Ng・遊戲畫面',
    pose: 'present',
    link: '睇 Sakura Walk 作品',
    words: '你面前呢條櫻花小路，係 Sion 用 Three.js 做嘅 Sakura Walk。'
  },
  {
    title: harbour.title,
    english: 'Victoria Harbour',
    short: '維港',
    project: harbour.id,
    caption: '維港漫步・星光大道夜景',
    credit: 'Sion Ng・互動畫面。地圖與夜景照片來源見作品頁。',
    pose: 'reflect',
    url: harbour.demo,
    link: '去星光大道夜遊',
    words: '你睇，呢度係星光大道，係 Sion 做嘅《維港漫步》。撳下面個連結，就可以喺星光大道開始夜遊。'
  },
  {
    title: '從剪接枱到展廳',
    english: 'The working archive',
    short: '短片',
    project: 'cell',
    caption: '品牌動態與社交內容',
    credit: 'Cell Medical Beauty・多媒體製作',
    pose: 'present',
    link: '睇品牌動態作品',
    words: '亦會用 AI 協助製作，再親自揀畫面同執細節。'
  },
  {
    title: mochi.title,
    english: mochi.title + ' ' + mochi.version,
    subtitle: mochi.english,
    short: 'Mochi',
    project: mochi.id,
    caption: mochi.title + '・雙主持實機畫面',
    credit: 'Sion Ng・公開示範畫面與原創 BOB 微縮舞台',
    model: 'mochi/stage.glb',
    pose: 'present',
    link: '睇完整案例與示範',
    words: '你睇，呢個係 Sion 自己構思嘅 Mochi Stage。佢同人工智能合作，整咗呢間虛擬製片室。呢個微縮舞台係用 BOB 整嘅。'
  },
  {
    title: '下一件作品',
    english: 'An open invitation',
    short: '後記',
    project: 'picopals-8bit',
    caption: 'PicoPals 8-Bit・虛擬寵物',
    credit: 'Sion Ng・GitHub 專案畫面',
    pose: 'welcome',
    link: '睇 PicoPals 作品',
    words: '最後望多眼呢隻八位元小寵物。多謝你陪我行完。'
  }
].map(stop => ({ image:projectById(stop.project)?.image, ...stop }));
