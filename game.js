// =====================================================================
//  KURTARMA MACERASI — 3 Bölümlük Karanlık Platform Oyunu 🖤💕
//  Berkay buradan kolayca kişiselleştirebilir 👇
// =====================================================================
const CONFIG = {
  oyuncuAdi: "Büşra",    // Oynayan kahraman (kurtaran)
  partnerAdi: "Berkay",  // Kurtarılacak kişi

  // Karakter (Büşra) sprite'ları — şeffaf PNG
  sprites: {
    normal: "assets/normal.png", // sabit dururken
    run: "assets/run.png",       // hareket ederken (sağa bakar; sola dönünce aynalanır)
    jump: "assets/jump.png",     // havadayken / zıplarken
  },

  // Kurtarılan kişinin (Berkay) Bitmoji'si — final ekranında çıkar
  partnerSprite: "assets/saved.png",

  kalpEmoji: "💖",

  // --- Hikâye metinleri ({oyuncu} ve {partner} otomatik isimle değişir) ---
  giris:
    "Karanlık bir büyücü {partner}'ı kaçırdı.\n Berkay'ı üç lanetli diyarın\n" +
    "en derinindeki kaleye hapsetti.\n\n" + "Senin görevin onu kurtarmak {oyuncu}.\n" +
    "Berkay'ın aşkını hisset ve onu ne olursa olsun kurtar!\nUnutma, tek ümidimiz sensin.",

  // Kaleye ulaşıp onu kurtarınca çıkan büyük final mesajı
  finalMesaj:
    "Karanlığın içinden geçtin, hiç yılmadın.\n" +
    "ve sonunda Berkay'ı kurtardın.\n" +
    "Berkay'dan bir not var.\nSon görevin ise o notu okumak!",

  // --- Berkay'dan Büşra'ya notlar 💌 ---
  // "NOTU OKU!" butonuna basınca tek tek, daktilo efektiyle gösterilir.
  // İstediğin kadar not ekleyebilir/değiştirebilirsin. Bol bol iltifat et 😉
  notlar: [
    "Vayy be sen neymişsin böyle,\nbeni kurtardığın için teşekkür ederim Büşella :)",
    "Umarım oynarken keyif almış ve mutlu olmuşsundur.",
    "Ne yazık ki fazla akıllı olduğun için sürprizi tahmin edebildin.",
    "Neyseee, demem gereken bazı şeyler var. \nOkumaya devam et bakalım.",
    "Seni çok seviyorum sevgilim, hayatımın her anını güzelleştirdiğin için teşekkür ederim.",
    "Seninle geçirdiğim her saniye benim için çok değerli ve çok özel.",
    "Ömrüm boyunca her yeni bir güne seninle başlamak, her yeni bir günü seninle bitirmek istiyorum.",
    "Ne olursa olsun seni her zaman seveceğim, her zaman yanında olacağım.",
    "Ve şimdiden doğum günün kutlu olsun, iyi ki doğdun sevgilim.",
    "Merak etme, en kısa zamanda asıl hediyeni de vereceğim :)",
    "İyi ki varsın sevgilim.\n— Seni çoookk sevennn aşkıınn Berkayy!!!",
  ],

  oyunSonuMesaji: "Karanlık bu sefer ağır bastı \nama aşk asla pes etmez. \nTekrar dene ve Berkay'ı kurtar!",

  // --- Kilit / açılış bulmacası ---
  // Doğru cevap: sevgili olduğumuz tarih (gün, ay, yıl)
  kilit: {
    gun: 6, ay: 1, yil: 2026, // 06.01.2026
    bulmaca:
      "Sen Berkay'ın sevgilisi olmalısın.\n" +
      "Şeyy, Berkay'ın bahsettiği kadar güzel olduğunu bilmiyordum.\n\n" +
      "Her neyse, hoş geldin.\n" +
      "Eğer gerçekten Büşra olduğunu kanıtlamak istiyorsan,\n\n" +
      "Berkay ile sevgili olduğunuz tarihi yaz.\n" +
      "Örneğin 01.01.2000 gibi.",
    hata: "Hayır, sen Büşra değilsin!",
  },

  baslangicCan: 3, // Her bölüm bu kadar canla başlar

  // Belli sayıda kalp toplayınca beliren aşk mesajları (skor = toplam kalp)
  mesajlar: [
    { skor: 4, metin: "Doğru yoldasın, devam et!" },
    { skor: 9, metin: "Berkay görseydi cesaretine hayran kalırdı!" },
    { skor: 15, metin: "Sen bir efsanesin!" },
    { skor: 22, metin: "Çok yaklaştın, işte böyle!" },
    { skor: 24, metin: "Acele et, zaman daralıyor!" },
  ],

  // Her bölümün adı, giriş metni ve düşman emojisi
  bolumler: [
    { ad: "Gölgeler Ormanı", dusman: "👻",
      giris: "Sisli ağaçların arasında hayaletler dolaşıyor.\nİlk diyara hoş geldin, {oyuncu}." },
    { ad: "Lanetli Bataklık", dusman: "💀",
      giris: "Zehirli sular ve ölümün izleri.\nBurada her adım daha tehlikeli. Dikkatli ol!" },
    { ad: "Karanlık Kale", dusman: "👹",
      giris: "Kalenin kapısındasın. \n{partner} en yukarıda tutsak.\nSon bir hamle ile Berkay'ı kurtar!" },
  ],
};

// =====================================================================
//  Motor — düzenlemen gerekmez.
// =====================================================================
const VIRTUAL_H = 540;
const GROUND_Y = 470;

// Bölüm geometrileri (artan zorluk). Renk paleti her bölüme ayrı atmosfer verir.
const LEVELS = [
  { // 1 — Gölgeler Ormanı (orta)
    worldWidth: 3000, startX: 60, goalX: 2820,
    groundSegments: [ { x: -60, w: 760 }, { x: 860, w: 560 }, { x: 1560, w: 1500 } ],
    platforms: [
      { x: 300, y: 360, w: 110, h: 22 }, { x: 700, y: 380, w: 110, h: 22 },
      { x: 870, y: 350, w: 100, h: 22 }, { x: 1200, y: 360, w: 110, h: 22 },
      { x: 1430, y: 380, w: 110, h: 22 }, { x: 1900, y: 350, w: 120, h: 22 },
      { x: 2350, y: 340, w: 120, h: 22 },
    ],
    hearts: [
      { x: 340, y: 320 }, { x: 560, y: 430 }, { x: 720, y: 346 }, { x: 900, y: 316 },
      { x: 1080, y: 430 }, { x: 1230, y: 326 }, { x: 1470, y: 346 }, { x: 1700, y: 430 },
      { x: 1940, y: 316 }, { x: 2150, y: 430 }, { x: 2390, y: 306 }, { x: 2780, y: 430 },
    ],
    enemies: [
      { minX: 400, maxX: 640, speed: 75 }, { minX: 900, maxX: 1380, speed: 85 },
      { minX: 1680, maxX: 1880, speed: 80 }, { minX: 2150, maxX: 2400, speed: 90 },
    ],
    palette: { skyTop: "#0c0a18", skyBottom: "#1d1430", mountain: "#150f24",
      ground: "#241a2e", groundTop: "#3a2a48", platform: "#2e2238", platformEdge: "#7a52a0", fog: "#5a4a78" },
  },
  { // 2 — Lanetli Bataklık (daha zor: dikenler, uçan düşman, hareketli platform)
    worldWidth: 3600, startX: 60, goalX: 3440,
    groundSegments: [ { x: -60, w: 500 }, { x: 680, w: 340 }, { x: 1180, w: 360 }, { x: 1700, w: 1900 } ],
    platforms: [
      { x: 300, y: 350, w: 80, h: 20 }, { x: 760, y: 330, w: 80, h: 20 },
      { x: 1050, y: 360, w: 80, h: 20 }, { x: 1240, y: 300, w: 80, h: 20 },
      { x: 1560, y: 360, w: 80, h: 20 }, { x: 1850, y: 330, w: 80, h: 20 },
      { x: 2150, y: 300, w: 80, h: 20 }, { x: 2500, y: 340, w: 90, h: 20 },
      { x: 2850, y: 300, w: 80, h: 20 }, { x: 3150, y: 340, w: 90, h: 20 },
    ],
    movers: [
      { baseX: 515, baseY: 432, w: 92, h: 18, axis: "x", range: 75, speed: 1.0, phase: 0 },
    ],
    spikes: [
      { x: 820, y: 458, w: 60, h: 12 }, { x: 2000, y: 458, w: 80, h: 12 }, { x: 2660, y: 458, w: 70, h: 12 },
    ],
    hearts: [
      { x: 300, y: 308 }, { x: 460, y: 432 }, { x: 760, y: 288 }, { x: 1060, y: 318 },
      { x: 1250, y: 258 }, { x: 1560, y: 318 }, { x: 1860, y: 288 }, { x: 2150, y: 258 },
      { x: 2500, y: 298 }, { x: 2850, y: 258 }, { x: 3300, y: 432 },
    ],
    enemies: [
      { minX: 200, maxX: 420, speed: 110 }, { minX: 700, maxX: 1000, speed: 115 },
      { minX: 1200, maxX: 1520, speed: 120 }, { minX: 1750, maxX: 2000, speed: 125 },
      { minX: 2700, maxX: 3100, speed: 120 },
      { minX: 1180, maxX: 1540, speed: 90, fly: true, baseY: 330, amp: 50, phase: 0 },
      { minX: 2150, maxX: 2520, speed: 100, fly: true, baseY: 320, amp: 60, phase: 1.2 },
    ],
    palette: { skyTop: "#08120d", skyBottom: "#12241a", mountain: "#0d1a12",
      ground: "#16241a", groundTop: "#28482f", platform: "#1c2e22", platformEdge: "#3f8a52", fog: "#3a6a48" },
  },
  { // 3 — Karanlık Kale (en zor: dikenler, uçan düşmanlar, hareketli + kırılan platformlar)
    worldWidth: 4000, startX: 60, goalX: 3840,
    groundSegments: [
      { x: -60, w: 380 }, { x: 520, w: 240 }, { x: 980, w: 220 },
      { x: 1460, w: 300 }, { x: 2000, w: 2000 },
    ],
    platforms: [
      { x: 360, y: 350, w: 70, h: 18 }, { x: 600, y: 300, w: 70, h: 18 },
      { x: 800, y: 360, w: 72, h: 18, crumble: true }, { x: 1020, y: 300, w: 70, h: 18 },
      { x: 1240, y: 350, w: 70, h: 18 }, { x: 1520, y: 300, w: 70, h: 18 },
      { x: 1820, y: 360, w: 72, h: 18, crumble: true }, { x: 2150, y: 320, w: 80, h: 18 },
      { x: 2450, y: 280, w: 70, h: 18 }, { x: 2750, y: 330, w: 80, h: 18 },
      { x: 3050, y: 290, w: 70, h: 18 }, { x: 3400, y: 330, w: 80, h: 18 },
    ],
    movers: [
      { baseX: 1285, baseY: 382, w: 90, h: 18, axis: "x", range: 85, speed: 1.0, phase: 0 },
      { baseX: 1835, baseY: 382, w: 90, h: 18, axis: "x", range: 78, speed: 1.1, phase: 1.0 },
      { baseX: 2600, baseY: 350, w: 86, h: 18, axis: "y", range: 90, speed: 0.9, phase: 0 },
    ],
    spikes: [
      { x: 280, y: 458, w: 50, h: 12 }, { x: 700, y: 458, w: 56, h: 12 },
      { x: 1080, y: 458, w: 56, h: 12 }, { x: 2200, y: 458, w: 70, h: 12 },
      { x: 2560, y: 458, w: 60, h: 12 }, { x: 2950, y: 458, w: 70, h: 12 },
      { x: 3300, y: 458, w: 60, h: 12 },
    ],
    hearts: [
      { x: 200, y: 430 }, { x: 360, y: 308 }, { x: 600, y: 258 }, { x: 1020, y: 258 },
      { x: 1285, y: 338 }, { x: 1520, y: 258 }, { x: 2150, y: 278 }, { x: 2450, y: 238 },
      { x: 2600, y: 250 }, { x: 3050, y: 248 }, { x: 3400, y: 288 }, { x: 3650, y: 430 },
    ],
    enemies: [
      { minX: 240, maxX: 420, speed: 140 }, { minX: 540, maxX: 740, speed: 150 },
      { minX: 1000, maxX: 1180, speed: 150 }, { minX: 1480, maxX: 1740, speed: 155 },
      { minX: 2050, maxX: 2300, speed: 160 }, { minX: 2400, maxX: 2700, speed: 160 },
      { minX: 2800, maxX: 3100, speed: 165 },
      { minX: 980, maxX: 1460, speed: 110, fly: true, baseY: 300, amp: 60, phase: 0 },
      { minX: 2000, maxX: 2500, speed: 120, fly: true, baseY: 300, amp: 70, phase: 0.8 },
      { minX: 3050, maxX: 3550, speed: 130, fly: true, baseY: 290, amp: 70, phase: 1.6 },
    ],
    palette: { skyTop: "#120406", skyBottom: "#2a0a12", mountain: "#1a0608",
      ground: "#241016", groundTop: "#4a1a24", platform: "#2a1218", platformEdge: "#a82838", fog: "#6a2230" },
  },
];

// Fizik
const GRAVITY = 2000, MOVE_SPEED = 270, JUMP_VEL = 730, MAX_FALL = 1300;
const CRUMBLE_TIME = 0.55; // kırılan platform üstünde durunca yok olma süresi (sn)

// --- DOM ---
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const levelLabelEl = document.getElementById("levelLabel");
const loveMessageEl = document.getElementById("loveMessage");
const tipBox = document.getElementById("tipBox");
const tipTextEl = document.getElementById("tipText");
const startScreen = document.getElementById("startScreen");
const storyScreen = document.getElementById("storyScreen");
const overScreen = document.getElementById("overScreen");
const winScreen = document.getElementById("winScreen");
const startBtn = document.getElementById("startBtn");
const storyBtn = document.getElementById("storyBtn");
const restartBtn = document.getElementById("restartBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const startNameEl = document.getElementById("startName");
const startTextEl = document.getElementById("startText");
const storyChapterEl = document.getElementById("storyChapter");
const storyTitleEl = document.getElementById("storyTitle");
const storyTextEl = document.getElementById("storyText");
const finalScoreEl = document.getElementById("finalScore");
const winScoreEl = document.getElementById("winScore");
const overMessageEl = document.getElementById("overMessage");
const winMessageEl = document.getElementById("winMessage");
const partnerImg = document.getElementById("partnerImg");
const partnerFallback = document.getElementById("partnerFallback");
const lockScreen = document.getElementById("lockScreen");
const lockInput = document.getElementById("lockInput");
const lockBtn = document.getElementById("lockBtn");
const lockError = document.getElementById("lockError");
const riddleText = document.getElementById("riddleText");
const noteScreen = document.getElementById("noteScreen");
const noteTextEl = document.getElementById("noteText");
const noteCounterEl = document.getElementById("noteCounter");
const noteBtn = document.getElementById("noteBtn");
const noteHearts = document.getElementById("noteHearts");

function tpl(s) { return s.replace(/{oyuncu}/g, CONFIG.oyuncuAdi).replace(/{partner}/g, CONFIG.partnerAdi); }

startNameEl.textContent = CONFIG.oyuncuAdi;
startTextEl.textContent = tpl(CONFIG.giris);
overMessageEl.textContent = tpl(CONFIG.oyunSonuMesaji);
winMessageEl.textContent = tpl(CONFIG.finalMesaj);

// Berkay'ın görseli (win ekranında varsa; kaldırıldıysa atlanır)
if (partnerImg) {
  partnerImg.src = CONFIG.partnerSprite;
  partnerImg.onerror = () => {
    partnerImg.classList.add("hidden");
    if (partnerFallback) partnerFallback.classList.remove("hidden");
  };
}

// --- Büşra sprite'ları ---
function loadSprite(src) {
  const img = new Image();
  const o = { img, ready: false };
  img.onload = () => { o.ready = true; };
  img.onerror = () => { o.ready = false; };
  img.src = src;
  return o;
}
const sprites = {
  normal: loadSprite(CONFIG.sprites.normal),
  run: loadSprite(CONFIG.sprites.run),
  jump: loadSprite(CONFIG.sprites.jump),
};
const CHAR_DRAW_SCALE = 1.2;

// =====================================================================
//  PIXEL ART SPRITE'LARI — her biri karakter ızgarası ('.' = saydam)
// =====================================================================
function drawSprite(spr, centerX, centerY, sizePx, flip) {
  const rows = spr.g, cols = rows[0].length, h = rows.length;
  const ps = sizePx / cols;                 // pixel blok boyutu (genişliğe göre)
  const startX = centerX - (cols * ps) / 2;
  const startY = centerY - (h * ps) / 2;
  for (let r = 0; r < h; r++) {
    const row = rows[r];
    for (let c = 0; c < cols; c++) {
      const ch = row[flip ? cols - 1 - c : c];
      if (ch === "." || ch === " ") continue;
      const col = spr.p[ch];
      if (!col) continue;
      ctx.fillStyle = col;
      ctx.fillRect(Math.floor(startX + c * ps), Math.floor(startY + r * ps),
                   Math.ceil(ps), Math.ceil(ps));
    }
  }
}
// Tabanı verilen y'ye oturtarak çizer (zemine basan figürler için)
function drawSpriteBottom(spr, centerX, bottomY, sizePx) {
  const rows = spr.g, cols = rows[0].length, h = rows.length;
  const ps = sizePx / cols;
  drawSprite(spr, centerX, bottomY - (h * ps) / 2, sizePx, false);
}

const SPR_GHOST = { p: { W: "#e8e6f5", E: "#2a2540", M: "#d23a6a" }, g: [
  "...WWWWWW...",
  "..WWWWWWWW..",
  ".WWWWWWWWWW.",
  "WWWWWWWWWWWW",
  "WWEEWWWWEEWW",
  "WWEEWWWWEEWW",
  "WWWWWWWWWWWW",
  "WWWWWMMWWWWW",
  "WWWWWWWWWWWW",
  "WWWWWWWWWWWW",
  "WW.WW..WW.WW",
  "W..W....W..W",
]};
const SPR_SKULL = { p: { B: "#e9e6d6", E: "#1a1622" }, g: [
  "..BBBBBBBB..",
  ".BBBBBBBBBB.",
  "BBBBBBBBBBBB",
  "BBEEBBBBEEBB",
  "BBEEBBBBEEBB",
  "BBBBBBBBBBBB",
  "BBBBBEEBBBBB",
  "BBBBBBBBBBBB",
  ".BBBBBBBBBB.",
  ".BEBEBEBEBB.",
  ".BBBBBBBBBB.",
  "..B.B.B.B...",
]};
const SPR_DEMON = { p: { H: "#d9c4a0", R: "#c0392b", E: "#ffe14d", M: "#3a0808", W: "#f5f0e0" }, g: [
  "H..........H",
  "HH........HH",
  ".RRRRRRRRRR.",
  "RRRRRRRRRRRR",
  "REERRRRRREER",
  "REERRRRRREER",
  "RRRRRRRRRRRR",
  "RMMMMMMMMMMR",
  "RWMWMWMWMWMR",
  "RRRRRRRRRRRR",
  ".RRRRRRRRRR.",
  "..RR....RR..",
]};
const SPR_BAT = { p: { B: "#2a2438", W: "#3d3556", E: "#ff4f4d" }, g: [
  "W.B......B.W",
  "WWBBBBBBBBWW",
  "WBBBBBBBBBBW",
  "BBEBBBBBBEBB",
  ".BBBBBBBBBB.",
  "..BB.BB.BB..",
]};
const SPR_HEART = { p: { R: "#ff3d8b", L: "#ff9ec4" }, g: [
  ".RR..RR.",
  "RRRRRRRR",
  "RLRRRRRR",
  "RRRRRRRR",
  ".RRRRRR.",
  "..RRRR..",
  "...RR...",
]};
// Boş can yuvası — kaybedilen can için içi boş (outline) pixel kalp
const SPR_HEART_EMPTY = { p: { O: "#6a4a86" }, g: [
  ".OO..OO.",
  "O..OO..O",
  "O......O",
  "O......O",
  ".O....O.",
  "..O..O..",
  "...OO...",
]};
const SPR_CASTLE = { p: { P: "#9a9ab2", S: "#6a6a86", K: "#241016", Y: "#ffe14d", F: "#ff2e93" }, g: [
  "F...............",
  "FP.P.P.P.P.P.P..",
  "FPPPPPPPPPPPPPP.",
  ".PPPPPPPPPPPPPP.",
  ".PPSSPPPPPPSSPP.",
  ".PPSSPPPPPPSSPP.",
  ".PPPPPPPPPPPPPP.",
  ".PPPPPYYPPPPPPP.",
  ".PPPPPYYPPPPPPP.",
  ".PPPPPPPPPPPPPP.",
  ".PPPPKKKKPPPPPP.",
  ".PPPPKKKKPPPPPP.",
  ".PPPPKKKKPPPPPP.",
  ".PPPPKKKKPPPPPP.",
  ".PPPPKKKKPPPPPP.",
  "SSSSSSSSSSSSSSSS",
]};
// Kahraman (Büşra) için pixel yer-tutucu — sprite PNG'leri yoksa kullanılır
const SPR_HERO = { p: { H: "#3a2a44", F: "#ffd9a0", E: "#2a2540", M: "#c0392b", D: "#ff6fae", B: "#5a3a90" }, g: [
  "..HHHHHH..",
  ".HHHHHHHH.",
  ".HFFFFFFH.",
  ".HFFFFFFH.",
  ".HEFFFEFH.",
  ".HFFFFFFH.",
  "..FFMMFF..",
  "..DDDDDD..",
  ".DDDDDDDD.",
  ".DDDDDDDD.",
  ".DDDDDDDD.",
  "..D....D..",
  "..D....D..",
  "..BB..BB..",
]};
const ENEMY_SPRITES = { "👻": SPR_GHOST, "💀": SPR_SKULL, "👹": SPR_DEMON, "🦇": SPR_BAT };

// Sprite ızgarasını HUD için keskin kenarlı pixel SVG ikonuna çevirir
function spriteSVG(spr, px, cls) {
  const rows = spr.g, cols = rows[0].length, h = rows.length;
  let rects = "";
  for (let r = 0; r < h; r++) {
    for (let c = 0; c < cols; c++) {
      const ch = rows[r][c];
      if (ch === "." || ch === " ") continue;
      const col = spr.p[ch];
      if (!col) continue;
      rects += `<rect x="${c}" y="${r}" width="1" height="1" fill="${col}"/>`;
    }
  }
  return `<svg class="pix-icon ${cls || ""}" width="${cols * px}" height="${h * px}" ` +
    `viewBox="0 0 ${cols} ${h}" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">${rects}</svg>`;
}
// HUD ikonları (bir kez üretilir)
const ICON_HEART_FULL = spriteSVG(SPR_HEART, 4, "icon-score");
const ICON_LIFE_FULL = spriteSVG(SPR_HEART, 3, "icon-life");
const ICON_LIFE_EMPTY = spriteSVG(SPR_HEART_EMPTY, 3, "icon-life");

// --- Canvas ölçek ---
let W = 0, H = 0, DPR = 1, scale = 1;
let stars = [];
function makeStars() {
  stars = [];
  for (let i = 0; i < 70; i++) {
    stars.push({ x: Math.random(), y: Math.random() * 0.55, s: Math.random() < 0.5 ? 1 : 2, tw: Math.random() * 6 });
  }
}
function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  W = rect.width; H = rect.height;
  canvas.width = Math.round(W * DPR);
  canvas.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.imageSmoothingEnabled = false; // pixel art: pürüzsüzleştirme kapalı
  scale = H / VIRTUAL_H;
  if (!stars.length) makeStars();
}
window.addEventListener("resize", resize);

// --- Durum ---
let state = "start"; // start | story | playing | over | win
let levelIndex = 0;
let curLevel = LEVELS[0];
let palette = LEVELS[0].palette;
let enemyEmoji = CONFIG.bolumler[0].dusman;
let goalEmoji = "🌀";
let score = 0, scoreAtLevelStart = 0;
let lives = CONFIG.baslangicCan;
let player = null, solids = [], hearts = [], enemies = [], particles = [], spikes = [], movers = [];
let camX = 0;
let respawn = { x: 60, y: GROUND_Y - 60 };
let invuln = 0;
let nextMessageIndex = 0;
let lastTime = 0;

function buildGeometry(i) {
  curLevel = LEVELS[i];
  palette = curLevel.palette;
  enemyEmoji = CONFIG.bolumler[i].dusman;
  goalEmoji = (i < LEVELS.length - 1) ? "🌀" : "🏰";
  particles = [];
  invuln = 0;

  solids = curLevel.groundSegments.map(g => ({
    x: g.x, y: GROUND_Y, w: g.w, h: VIRTUAL_H - GROUND_Y + 120, isGround: true, active: true,
  })).concat(curLevel.platforms.map(p => ({
    x: p.x, y: p.y, w: p.w, h: p.h, isGround: false, active: true,
    crumble: !!p.crumble, crumbling: false, timer: 0,
  })));

  // Hareketli platformlar — hem solids'e eklenir hem movers ile her kare güncellenir
  movers = (curLevel.movers || []).map(m => ({
    x: m.baseX, y: m.baseY, w: m.w, h: m.h, isGround: false, active: true, mover: true,
    baseX: m.baseX, baseY: m.baseY, axis: m.axis, range: m.range, speed: m.speed, phase: m.phase || 0,
    dx: 0, dy: 0,
  }));
  for (const m of movers) solids.push(m);

  spikes = (curLevel.spikes || []).map(s => ({ x: s.x, y: s.y, w: s.w, h: s.h }));

  hearts = curLevel.hearts.map(h => ({ x: h.x, y: h.y, size: 34, collected: false }));
  enemies = curLevel.enemies.map(e => ({
    x: e.minX, y: e.fly ? e.baseY : GROUND_Y - 42, w: 42, h: 42,
    minX: e.minX, maxX: e.maxX, dir: 1, speed: e.speed, alive: true,
    fly: !!e.fly, baseY: e.baseY || 0, amp: e.amp || 0, vspeed: e.vspeed || 2.4, phase: e.phase || 0,
    emoji: e.emoji || (e.fly ? "🦇" : enemyEmoji),
  }));

  player = { x: curLevel.startX, y: GROUND_Y - 60, w: 44, h: 60, vx: 0, vy: 0, facing: 1, onGround: true };
  respawn = { x: curLevel.startX, y: GROUND_Y - 60 };
  camX = 0;

  nextMessageIndex = CONFIG.mesajlar.filter(m => m.skor <= score).length;
  updateHUD();
}

function updateHUD() {
  // Skor: pixel kalp ikonu + toplanan kalp sayısı
  scoreEl.innerHTML = `${ICON_HEART_FULL}<span class="hud-num">${score}</span>`;
  // Can barı: toplam yuvalar — dolu (kalan can) + boş (kaybedilen can)
  let livesHTML = "";
  for (let i = 0; i < CONFIG.baslangicCan; i++) {
    livesHTML += i < lives ? ICON_LIFE_FULL : ICON_LIFE_EMPTY;
  }
  livesEl.innerHTML = livesHTML;
  levelLabelEl.textContent = `${levelIndex + 1}/${LEVELS.length} · ${CONFIG.bolumler[levelIndex].ad}`;
}

// --- Giriş ---
const input = { left: false, right: false };
let wantJump = false;

function bindHold(el, onDown, onUp) {
  el.addEventListener("pointerdown", (e) => { e.preventDefault(); onDown(); });
  el.addEventListener("pointerup", (e) => { e.preventDefault(); onUp(); });
  el.addEventListener("pointerleave", () => onUp());
  el.addEventListener("pointercancel", () => onUp());
}
bindHold(document.getElementById("btnLeft"), () => input.left = true, () => input.left = false);
bindHold(document.getElementById("btnRight"), () => input.right = true, () => input.right = false);
document.getElementById("btnJump").addEventListener("pointerdown", (e) => { e.preventDefault(); wantJump = true; });

window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" || e.key === "a") input.left = true;
  else if (e.key === "ArrowRight" || e.key === "d") input.right = true;
  else if ((e.key === " " || e.key === "ArrowUp" || e.key === "w") && !e.repeat) wantJump = true;
});
window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft" || e.key === "a") input.left = false;
  else if (e.key === "ArrowRight" || e.key === "d") input.right = false;
});

// --- Yardımcılar ---
function overlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function showLoveMessage(text) {
  loveMessageEl.textContent = text;
  loveMessageEl.classList.add("show");
  clearTimeout(showLoveMessage._t);
  showLoveMessage._t = setTimeout(() => loveMessageEl.classList.remove("show"), 2200);
}

function checkMessages() {
  while (nextMessageIndex < CONFIG.mesajlar.length && score >= CONFIG.mesajlar[nextMessageIndex].skor) {
    showLoveMessage(CONFIG.mesajlar[nextMessageIndex].metin);
    nextMessageIndex++;
  }
}

// --- Daktilo (typewriter) ipucu animasyonu ---
const TIP_CONTROLS =
  "◀ ▶ tuşlarıyla yürü.\n⤴ tuşuyla zıpla.\nKalpleri topla, düşmanlara dikkat et!";
const TIP_FIRST_DEATH =
  "Canın eksildi ama pes yok!\nDüşmanların üstüne zıplayarak\nonları alt edebilirsin.";

let controlsTipShown = false;   // 1. bölüm kontrol ipucu (macera başına bir kez)
let firstDeathTipShown = false; // ilk ölüm ipucu (macera başına bir kez)
let _tipType = null, _tipHide = null;

function showTip(text, holdMs = 2600, speed = 42, onDone) {
  clearInterval(_tipType);
  clearTimeout(_tipHide);
  tipBox.classList.add("show");
  tipTextEl.textContent = "";
  let i = 0;
  _tipType = setInterval(() => {
    tipTextEl.textContent = text.slice(0, ++i);
    if (i >= text.length) {
      clearInterval(_tipType);
      if (onDone) onDone();          // yazma bitti -> oyunu baslat
      _tipHide = setTimeout(hideTip, holdMs);
    }
  }, speed);
}

function hideTip() {
  clearInterval(_tipType);
  clearTimeout(_tipHide);
  tipBox.classList.remove("show");
}

function resetTips() {
  controlsTipShown = false;
  firstDeathTipShown = false;
  hideTip();
}

function spawnParticles(x, y, emoji, n = 8) {
  // emoji -> pixel parçacık türü
  const kind = emoji === "🪨" ? "rock" : emoji === "✨" ? "spark" : "heart";
  for (let i = 0; i < n; i++) {
    particles.push({
      x, y, vx: (Math.random() - 0.5) * 220, vy: (Math.random() - 0.5) * 220 - 80,
      life: 0.6, kind, size: 8 + Math.random() * 8,
    });
  }
}

function loseLife() {
  lives--;
  updateHUD();
  navigator.vibrate && navigator.vibrate(140);
  if (lives <= 0) { endGame(); return; }
  invuln = 1.4;
  player.x = respawn.x; player.y = respawn.y - 4; player.vx = 0; player.vy = 0;
  // İlk ölümde kısa daktilo ipucu (macera başına bir kez)
  if (!firstDeathTipShown) {
    firstDeathTipShown = true;
    showTip(TIP_FIRST_DEATH, 2800);
  }
}

// --- Güncelleme ---
function update(dtMs) {
  if (state !== "playing") return;
  const dt = dtMs / 1000;
  const t = performance.now() / 1000;
  if (invuln > 0) invuln -= dt;

  // Hareketli platformlar: konum güncelle + üstündeki oyuncuyu taşı
  for (const m of movers) {
    const oldX = m.x, oldY = m.y;
    const off = Math.sin(t * m.speed + m.phase) * m.range;
    if (m.axis === "y") { m.y = m.baseY + off; } else { m.x = m.baseX + off; }
    m.dx = m.x - oldX; m.dy = m.y - oldY;
    const riding = player.onGround &&
      player.x + player.w > m.x && player.x < m.x + m.w &&
      Math.abs((player.y + player.h) - oldY) < 6;
    if (riding) { player.x += m.dx; player.y += m.dy; }
  }

  const dir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  player.vx = dir * MOVE_SPEED;
  if (dir !== 0) player.facing = dir;

  player.x += player.vx * dt;
  if (player.x < 0) player.x = 0;
  for (const s of solids) {
    if (s.active === false) continue;
    if (overlap(player, s)) {
      if (player.vx > 0) player.x = s.x - player.w;
      else if (player.vx < 0) player.x = s.x + s.w;
      player.vx = 0;
    }
  }

  if (wantJump && player.onGround) { player.vy = -JUMP_VEL; player.onGround = false; }
  wantJump = false;

  player.vy = Math.min(player.vy + GRAVITY * dt, MAX_FALL);
  player.y += player.vy * dt;
  player.onGround = false;
  for (const s of solids) {
    if (s.active === false) continue;
    if (overlap(player, s)) {
      if (player.vy > 0) {
        player.y = s.y - player.h; player.vy = 0; player.onGround = true;
        if (s.isGround) { respawn.x = Math.max(0, Math.min(player.x, curLevel.worldWidth - player.w)); respawn.y = player.y; }
        if (s.crumble && !s.crumbling) s.crumbling = true; // üstüne basıldı, geri sayım başlasın
      } else if (player.vy < 0) { player.y = s.y + s.h; player.vy = 0; }
    }
  }

  // Kırılan platformlar: süre dolunca yok ol
  for (const s of solids) {
    if (s.crumble && s.crumbling && s.active) {
      s.timer += dt;
      if (s.timer >= CRUMBLE_TIME) {
        s.active = false;
        spawnParticles(s.x + s.w / 2, s.y + s.h, "🪨", 8);
      }
    }
  }

  if (player.y > VIRTUAL_H + 80) { loseLife(); return; }

  for (const e of enemies) {
    if (!e.alive) continue;
    e.x += e.dir * e.speed * dt;
    if (e.x <= e.minX) { e.x = e.minX; e.dir = 1; }
    if (e.x + e.w >= e.maxX) { e.x = e.maxX - e.w; e.dir = -1; }
    if (e.fly) e.y = e.baseY + Math.sin(t * e.vspeed + e.phase) * e.amp;
    if (overlap(player, e)) {
      const stomp = player.vy > 0 && (player.y + player.h - e.y) < 26;
      if (stomp) {
        e.alive = false; player.vy = -JUMP_VEL * 0.6;
        spawnParticles(e.x + e.w / 2, e.y, "✨", 10);
      } else if (invuln <= 0) {
        player.vy = -340; loseLife(); return;
      }
    }
  }

  // Dikenler — dokunmak ölümcül
  for (const sp of spikes) {
    if (invuln <= 0 && overlap(player, sp)) { player.vy = -340; loseLife(); return; }
  }

  for (const h of hearts) {
    if (h.collected) continue;
    if (overlap(player, { x: h.x, y: h.y, w: h.size, h: h.size })) {
      h.collected = true; score++; updateHUD();
      spawnParticles(h.x + h.size / 2, h.y + h.size / 2, CONFIG.kalpEmoji);
      checkMessages();
    }
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 500 * dt; p.life -= dt;
    if (p.life <= 0) particles.splice(i, 1);
  }

  if (player.x + player.w / 2 >= curLevel.goalX) { onLevelComplete(); return; }

  const viewW = W / scale;
  const target = player.x + player.w / 2 - viewW * 0.38;
  camX = Math.max(0, Math.min(target, curLevel.worldWidth - viewW));
}

// --- Çizim ---
function sx(wx) { return (wx - camX) * scale; }
function sy(wy) { return wy * scale; }

function drawBackground() {
  const viewW = W / scale;
  // Gökyüzü — pixel art bant geçişi (gradyan yerine basamaklı renk şeritleri)
  const bands = 6;
  for (let i = 0; i < bands; i++) {
    ctx.fillStyle = mixColor(palette.skyTop, palette.skyBottom, i / (bands - 1));
    ctx.fillRect(0, Math.floor((H / bands) * i), W, Math.ceil(H / bands) + 1);
  }

  drawStars();
  drawMoon();
  drawMountains();
  drawFog();
}

// İki hex rengi t oranında karıştır (pixel bantlar için)
function mixColor(a, b, t) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ar = pa >> 16, ag = (pa >> 8) & 255, ab = pa & 255;
  const br = pb >> 16, bg = (pb >> 8) & 255, bb = pb & 255;
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const bl = Math.round(ab + (bb - ab) * t);
  return `rgb(${r},${g},${bl})`;
}

function drawStars() {
  const t = performance.now() / 1000;
  const sz = Math.max(2, Math.round(2 * scale));
  for (const st of stars) {
    const a = 0.5 + 0.5 * Math.sin(t * 1.5 + st.tw);
    ctx.globalAlpha = 0.25 + a * 0.55;
    ctx.fillStyle = "#e6e0ff";
    ctx.fillRect(Math.floor(st.x * W), Math.floor(st.y * H), sz * st.s, sz * st.s);
  }
  ctx.globalAlpha = 1;
}

function drawMoon() {
  const cx = W * 0.8, cy = H * 0.16, R = Math.min(W, H) * 0.06;
  const blk = Math.max(3, Math.round(R / 5));
  // hale
  ctx.globalAlpha = 0.16; ctx.fillStyle = "#cfc3ec";
  ctx.beginPath(); ctx.arc(cx, cy, R * 1.7, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
  // blok disk
  for (let y = -R; y < R; y += blk) {
    for (let x = -R; x < R; x += blk) {
      if (x * x + y * y <= R * R) {
        // küçük krater için bazı blokları koyu yap
        const crater = (x > R * 0.1 && x < R * 0.5 && y > -R * 0.4 && y < 0) ||
                       (x > -R * 0.5 && x < -R * 0.1 && y > R * 0.1 && y < R * 0.5);
        ctx.fillStyle = crater ? "#c4bce0" : "#eae4ff";
        ctx.fillRect(Math.floor(cx + x), Math.floor(cy + y), blk, blk);
      }
    }
  }
}

function drawMountains() {
  const viewW = W / scale, baseY = sy(GROUND_Y), step = 220, px = camX * 0.4;
  const blk = Math.max(6, Math.round(16 * scale));
  ctx.fillStyle = palette.mountain;
  const sStart = Math.floor((px - step) / step) * step;
  for (let wx = sStart; wx < px + viewW + step; wx += step) {
    const screenX = (wx - px) * scale;
    const peakH = (100 + ((Math.abs(wx) / step) % 3) * 38) * scale;
    const halfW = (step / 2) * scale;
    const rows = Math.max(1, Math.round(peakH / blk));
    const cxp = screenX + halfW;
    for (let r = 0; r < rows; r++) {
      const ry = baseY - r * blk;
      const w = (halfW * (rows - r)) / rows; // tepeye doğru daralan basamaklar
      ctx.fillRect(Math.floor(cxp - w), Math.floor(ry - blk), Math.ceil(w * 2), Math.ceil(blk) + 1);
    }
  }
}

function drawFog() {
  const t = performance.now() / 1000;
  ctx.fillStyle = palette.fog;
  const blk = Math.max(4, Math.round(10 * scale));
  for (let k = 0; k < 3; k++) {
    const fy = Math.floor(sy(GROUND_Y - 18 - k * 46));
    const span = W + 360;
    ctx.globalAlpha = 0.08 + k * 0.02;
    const ox = ((t * (14 + k * 8) + k * 200) % span) - 180;
    for (let i = 0; i < 18; i++) {
      const fx = Math.floor(ox + i * blk * 3 + Math.sin(i * 1.3 + k) * blk);
      const fw = blk * (2 + (i % 3));
      ctx.fillRect(fx, fy, fw, blk * 2);
    }
  }
  ctx.globalAlpha = 1;
}

function drawSolids() {
  const px = Math.max(2, Math.round(1 * scale)); // ince hat kalınlığı
  for (const s of solids) {
    if (s.active === false) continue;
    let shake = 0, alpha = 1;
    if (s.crumble && s.crumbling) {
      shake = Math.round(Math.sin(performance.now() / 40) * 2 * scale);
      alpha = 1 - (s.timer / CRUMBLE_TIME) * 0.45;
    }
    const x = Math.floor(sx(s.x) + shake), y = Math.floor(sy(s.y));
    const w = Math.ceil(s.w * scale), h = Math.ceil(s.h * scale);
    if (x > W || x + w < 0) continue;
    ctx.globalAlpha = alpha;

    if (s.isGround) {
      ctx.fillStyle = palette.ground; ctx.fillRect(x, y, w, h);
      ctx.fillStyle = palette.groundTop; ctx.fillRect(x, y, w, Math.ceil(8 * scale));
      // pixel tuğla deseni (yatay + dikey harç çizgileri)
      const bw = Math.round(26 * scale), bh = Math.round(18 * scale), top = y + Math.ceil(8 * scale);
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      for (let by = top; by < y + h; by += bh) ctx.fillRect(x, Math.floor(by), w, px);
      for (let r = 0, by = top; by < y + h; by += bh, r++) {
        const off = (r % 2) * (bw / 2);
        for (let bx = x + off; bx < x + w; bx += bw) ctx.fillRect(Math.floor(bx), Math.floor(by), px, Math.min(bh, y + h - by));
      }
    } else {
      const edge = s.mover ? "#ffd36e" : (s.crumble ? "#c87a4a" : palette.platformEdge);
      ctx.fillStyle = palette.platform; ctx.fillRect(x, y, w, h);
      ctx.fillStyle = edge; ctx.fillRect(x, y, w, Math.max(2, Math.ceil(3 * scale)));         // üst kenar
      ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(x, y + h - px, w, px);                   // alt gölge
      // köşe çentikleri (pixel görünüm için köşeleri "kes")
      ctx.fillStyle = palette.skyBottom;
      ctx.fillRect(x, y, px, px); ctx.fillRect(x + w - px, y, px, px);
      if (s.mover) {
        ctx.fillStyle = "#ffd36e"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.font = `${Math.round(13 * scale)}px monospace`;
        ctx.fillText(s.axis === "y" ? "↕" : "↔", x + w / 2, y + h / 2);
      }
    }
    ctx.globalAlpha = 1;
  }
}

function drawSpikes() {
  for (const sp of spikes) {
    const x = sx(sp.x), y = sy(sp.y), w = sp.w * scale, h = sp.h * scale;
    if (x > W || x + w < 0) continue;
    const tooth = 14 * scale, n = Math.max(1, Math.floor(w / tooth));
    const step = w / n, rows = 4;
    for (let i = 0; i < n; i++) {
      const bx = x + i * step;
      for (let r = 0; r < rows; r++) {            // basamaklı pixel üçgen (yukarı sivri)
        const tw = step * (r + 1) / rows;
        const inset = (step - tw) / 2;
        const ry = y + h * r / rows;
        ctx.fillStyle = r === 0 ? "#eef1ff" : "#aab0d0";
        ctx.fillRect(Math.floor(bx + inset), Math.floor(ry), Math.ceil(tw), Math.ceil(h / rows) + 1);
        ctx.fillStyle = "rgba(0,0,0,0.25)";                                  // sağ gölge
        ctx.fillRect(Math.floor(bx + inset + tw - Math.max(1, scale)), Math.floor(ry), Math.max(1, Math.round(scale)), Math.ceil(h / rows) + 1);
      }
    }
  }
}

function drawHearts() {
  for (const h of hearts) {
    if (h.collected) continue;
    const bob = Math.round(Math.sin(performance.now() / 300 + h.x) * 4);
    const gx = sx(h.x + h.size / 2), gy = sy(h.y + h.size / 2 + bob);
    const rg = ctx.createRadialGradient(gx, gy, 0, gx, gy, h.size * scale);
    rg.addColorStop(0, "rgba(255,120,180,0.45)"); rg.addColorStop(1, "rgba(255,120,180,0)");
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(gx, gy, h.size * scale, 0, Math.PI * 2); ctx.fill();
    drawSprite(SPR_HEART, gx, gy, h.size * scale, false);
  }
}

function drawEnemies() {
  const t = performance.now() / 1000;
  for (const e of enemies) {
    if (!e.alive) continue;
    const spr = e.fly ? SPR_BAT : (ENEMY_SPRITES[e.emoji] || SPR_GHOST);
    const bob = e.fly ? 0 : Math.round(Math.sin(t * 4 + e.x) * 1.5 * scale);
    drawSprite(spr, sx(e.x + e.w / 2), sy(e.y + e.h / 2) + bob, e.w * scale, e.dir < 0);
  }
}

function drawGoal() {
  const gx = sx(curLevel.goalX + 40), gy = sy(GROUND_Y);
  if (levelIndex < LEVELS.length - 1) {
    // PORTAL — nabız gibi atan iç içe pixel kareler
    const t = performance.now() / 240;
    const cy = gy - 70 * scale;
    const colors = ["#ff5cc4", "#c77dff", "#7b2ff7", "#3a1a6a"];
    const rg = ctx.createRadialGradient(gx, cy, 0, gx, cy, 110 * scale);
    rg.addColorStop(0, "rgba(199,125,255,0.4)"); rg.addColorStop(1, "rgba(199,125,255,0)");
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(gx, cy, 110 * scale, 0, Math.PI * 2); ctx.fill();
    for (let i = 4; i >= 1; i--) {
      const sz = (i * 15 + Math.sin(t) * 3) * scale;
      ctx.fillStyle = colors[(i + Math.floor(t)) % colors.length];
      ctx.fillRect(Math.floor(gx - sz), Math.floor(cy - sz), Math.ceil(sz * 2), Math.ceil(sz * 2));
    }
  } else {
    // KALE — pixel sprite, zemine oturur
    const rg = ctx.createRadialGradient(gx, gy - 60 * scale, 0, gx, gy - 60 * scale, 130 * scale);
    rg.addColorStop(0, "rgba(255,80,120,0.35)"); rg.addColorStop(1, "rgba(255,80,120,0)");
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(gx, gy - 60 * scale, 130 * scale, 0, Math.PI * 2); ctx.fill();
    drawSpriteBottom(SPR_CASTLE, gx, gy, 150 * scale);
  }
}

function pickSprite() {
  let s = !player.onGround ? sprites.jump : (Math.abs(player.vx) > 1 ? sprites.run : sprites.normal);
  if (!s.ready) s = [sprites.normal, sprites.run, sprites.jump].find(v => v.ready) || s;
  return s;
}

function drawPlayer() {
  if (invuln > 0 && Math.floor(performance.now() / 90) % 2 === 0) return;
  const boxX = sx(player.x), boxW = player.w * scale, boxH = player.h * scale;
  const cx = boxX + boxW / 2;
  const footY = sy(player.y) + boxH;
  const s = pickSprite();
  ctx.save();
  if (player.facing < 0) { ctx.translate(cx, 0); ctx.scale(-1, 1); ctx.translate(-cx, 0); }
  if (s && s.ready) {
    const aspect = (s.img.naturalWidth && s.img.naturalHeight) ? s.img.naturalWidth / s.img.naturalHeight : 0.6;
    const drawH = boxH * CHAR_DRAW_SCALE;
    const drawW = drawH * aspect;
    ctx.drawImage(s.img, cx - drawW / 2, footY - drawH, drawW, drawH);
  } else {
    // pixel yer-tutucu kahraman (sprite yoksa)
    drawSpriteBottom(SPR_HERO, cx, footY, boxW * 1.4);
  }
  ctx.restore();
}

function drawParticles() {
  for (const p of particles) {
    ctx.globalAlpha = Math.max(0, p.life / 0.6);
    const x = sx(p.x), y = sy(p.y);
    if (p.kind === "heart") {
      drawSprite(SPR_HEART, x, y, p.size * scale * 1.4, false);
    } else {
      const sz = Math.max(2, Math.round(p.size * 0.6 * scale));
      ctx.fillStyle = p.kind === "rock" ? "#9a6a4a" : "#fff3a0"; // rock / spark
      ctx.fillRect(Math.floor(x - sz / 2), Math.floor(y - sz / 2), sz, sz);
    }
  }
  ctx.globalAlpha = 1;
}

function drawVignette() {
  const vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.28, W / 2, H / 2, Math.max(W, H) * 0.75);
  vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.6)");
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
}

function render() {
  ctx.clearRect(0, 0, W, H);
  drawBackground();
  if (player) {
    drawSolids(); drawSpikes(); drawGoal(); drawHearts(); drawEnemies(); drawParticles(); drawPlayer();
  }
  drawVignette();
}

// --- Ana döngü ---
function loop(t) {
  if (!lastTime) lastTime = t;
  let dt = t - lastTime; lastTime = t;
  if (dt > 50) dt = 50;
  if (state === "playing") update(dt);
  render();
  requestAnimationFrame(loop);
}

// --- Akış ---
function startAdventure() {
  resize();
  score = 0;
  resetTips();
  showStory(0);
}

function showStory(i) {
  levelIndex = i;
  state = "story";
  hideTip();
  storyChapterEl.textContent = `Bölüm ${i + 1} / ${LEVELS.length}`;
  storyTitleEl.textContent = CONFIG.bolumler[i].ad;
  storyTextEl.textContent = tpl(CONFIG.bolumler[i].giris);
  startScreen.classList.add("hidden");
  overScreen.classList.add("hidden");
  winScreen.classList.add("hidden");
  storyScreen.classList.remove("hidden");
}

function startLevel(i) {
  levelIndex = i;
  lives = CONFIG.baslangicCan;
  scoreAtLevelStart = score;
  buildGeometry(i);
  storyScreen.classList.add("hidden");
  overScreen.classList.add("hidden");
  winScreen.classList.add("hidden");
  hideTip();
  // 1. bolumde kontrol ipucu: tip yazilirken oyun "intro" durumunda DONAR,
  // yazma bittiginde (beginPlay) oyun baslar. (macera basina bir kez)
  if (i === 0 && !controlsTipShown) {
    controlsTipShown = true;
    state = "intro";
    setTimeout(() => {
      if (state !== "intro") return;
      showTip(TIP_CONTROLS, 3600, 42, beginPlay);
    }, 450);
  } else {
    state = "playing";
  }
}

// Intro (kontrol ipucu) bitince gercek oyunu baslatir
function beginPlay() {
  if (state !== "intro") return;
  wantJump = false;   // intro sirasinda basilan ziplama oyuna tasmasin
  state = "playing";
}

function onLevelComplete() {
  spawnParticles(player.x, player.y - 20, CONFIG.kalpEmoji, 16);
  if (levelIndex < LEVELS.length - 1) {
    showStory(levelIndex + 1);
  } else {
    winGame();
  }
}

function endGame() {
  state = "over";
  hideTip();
  score = scoreAtLevelStart; // bu bölümde toplananları geri al
  updateHUD();
  finalScoreEl.textContent = score;
  overScreen.classList.remove("hidden");
}

function winGame() {
  state = "win";
  hideTip();
  winScoreEl.textContent = score;
  winScreen.classList.remove("hidden");
}

// --- Berkay'ın notları (daktilo + uçuşan kalpler) ---
let noteIndex = 0, noteTyping = false, _noteTimer = null, _heartTimer = null;

function openNotes() {
  state = "notes";
  noteIndex = 0;
  winScreen.classList.add("hidden");
  noteScreen.classList.remove("hidden");
  startHeartRain();
  typeNote(0);
}

function typeNote(i) {
  const notes = CONFIG.notlar;
  const chars = Array.from(tpl(notes[i])); // emoji'leri bölmemek için code-point dizisi
  noteCounterEl.textContent = `NOT ${i + 1} / ${notes.length}`;
  noteBtn.textContent = (i >= notes.length - 1) ? "Yeniden oyna ↺" : "Sonraki ▶";
  clearInterval(_noteTimer);
  noteTyping = true;
  noteTextEl.textContent = "";
  let c = 0;
  _noteTimer = setInterval(() => {
    noteTextEl.textContent = chars.slice(0, ++c).join("");
    if (c >= chars.length) { clearInterval(_noteTimer); noteTyping = false; }
  }, 45);
}

function noteAdvance() {
  // Yazma sürerken basılırsa: önce metni tamamla
  if (noteTyping) {
    clearInterval(_noteTimer);
    noteTextEl.textContent = tpl(CONFIG.notlar[noteIndex]);
    noteTyping = false;
    return;
  }
  if (noteIndex < CONFIG.notlar.length - 1) {
    noteIndex++;
    typeNote(noteIndex);
  } else {
    closeNotes();          // son nottan sonra oyunu yeniden başlat
    score = 0; resetTips(); showStory(0);
  }
}

function closeNotes() {
  clearInterval(_noteTimer);
  stopHeartRain();
  noteScreen.classList.add("hidden");
}

// Kart arkasında yukarı süzülen pixel kalpler
function spawnFloatHeart() {
  const el = document.createElement("div");
  el.className = "fh";
  const size = 14 + Math.floor(Math.random() * 16);
  el.innerHTML = spriteSVG(SPR_HEART, Math.max(2, Math.round(size / 8)), "");
  el.style.left = Math.random() * 90 + "%";
  el.style.animationDuration = (2.6 + Math.random() * 1.8) + "s";
  noteHearts.appendChild(el);
  setTimeout(() => el.remove(), 4600);
}
function startHeartRain() {
  stopHeartRain();
  for (let i = 0; i < 4; i++) setTimeout(spawnFloatHeart, i * 180);
  _heartTimer = setInterval(spawnFloatHeart, 420);
}
function stopHeartRain() {
  clearInterval(_heartTimer);
  noteHearts.innerHTML = "";
}

noteBtn.addEventListener("click", noteAdvance);

// --- Kilit / bulmaca ekranı ---
riddleText.textContent = tpl(CONFIG.kilit.bulmaca);

function tryUnlock() {
  // Girdiden tarihi esnekçe çıkar: "1.6.2026", "01/06/2026", "01062026" hepsi olur
  const raw = lockInput.value.trim();
  const m = raw.match(/(\d{1,2})\D*(\d{1,2})\D*(\d{2,4})/);
  let ok = false;
  if (m) {
    const gun = parseInt(m[1], 10);
    const ay = parseInt(m[2], 10);
    let yil = parseInt(m[3], 10);
    if (yil < 100) yil += 2000; // 26 -> 2026
    ok = gun === CONFIG.kilit.gun && ay === CONFIG.kilit.ay && yil === CONFIG.kilit.yil;
  }

  if (ok) {
    lockError.textContent = "";
    lockScreen.classList.add("hidden");
    startScreen.classList.remove("hidden"); // doğru bilince ilk hikâyeye giden başlangıç ekranı açılır
  } else {
    lockError.textContent = CONFIG.kilit.hata;
    const card = lockScreen.querySelector(".card");
    card.classList.remove("shake");
    void card.offsetWidth; // animasyonu yeniden tetikle
    card.classList.add("shake");
    navigator.vibrate && navigator.vibrate(120);
    lockInput.select();
  }
}

lockBtn.addEventListener("click", tryUnlock);
lockInput.addEventListener("keydown", (e) => { if (e.key === "Enter") tryUnlock(); });

startBtn.addEventListener("click", startAdventure);
storyBtn.addEventListener("click", () => startLevel(levelIndex));
restartBtn.addEventListener("click", () => startLevel(levelIndex));
playAgainBtn.addEventListener("click", openNotes);

// --- Başlat ---
resize();
state = "start";
requestAnimationFrame(loop);
