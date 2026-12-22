window.SLAY = window.SLAY || {};

SLAY.SQUADS.tiktok = { id: "tiktok", name: "TIKTOK", color: "#FF4D8D", glow: "rgba(255,77,141,.4)" };
SLAY.SQUADS.kick = { id: "kick", name: "KICK", color: "#53FC18", glow: "rgba(83,252,24,.35)" };
SLAY.SQUADS.music = { id: "music", name: "МУЗЫКА", color: "#C084FC", glow: "rgba(192,132,252,.4)" };
SLAY.SQUADS.sport = { id: "sport", name: "СПОРТ", color: "#38BDF8", glow: "rgba(56,189,248,.4)" };
SLAY.SQUADS.auto = { id: "auto", name: "АВТО", color: "#FB7185", glow: "rgba(251,113,133,.4)" };

const REAL_META = {
  a4: { subs: 46200000, platform: "YouTube", genre: "Челленджи", tags: ["flex", "youtube", "show", "audience"] },
  kuplinov: { subs: 16800000, platform: "YouTube", genre: "Игры", tags: ["letsplay", "ded", "youtube", "mc"] },
  edison: { subs: 15400000, platform: "YouTube", genre: "Игры", tags: ["mc", "letsplay", "youtube", "audience"] },
  eeoneguy: { subs: 14100000, platform: "YouTube", genre: "Игры", tags: ["ded", "youtube", "letsplay"] },
  litvin: { subs: 12800000, platform: "YouTube", genre: "IRL", tags: ["irl", "flex", "youtube", "show"] },
  maslennikov: { subs: 11600000, platform: "YouTube", genre: "Шоу", tags: ["youtube", "show", "flex"] },
  plus100500: { subs: 10900000, platform: "YouTube", genre: "Юмор", tags: ["ded", "youtube", "review"] },
  marmok: { subs: 9800000, platform: "YouTube", genre: "Игры", tags: ["letsplay", "youtube", "clips"] },
  jove: { subs: 9100000, platform: "YouTube", genre: "Игры", tags: ["ded", "youtube", "letsplay"] },
  exile: { subs: 8200000, platform: "YouTube", genre: "Челленджи", tags: ["youtube", "flex", "show", "irl", "king"] },
  brian: { subs: 7600000, platform: "YouTube", genre: "Юмор", tags: ["youtube", "letsplay", "clips"] },
  wylsa: { subs: 7100000, platform: "YouTube", genre: "Обзоры", tags: ["review", "youtube", "ded"] },
  fixeye: { subs: 6800000, platform: "YouTube", genre: "Игры", tags: ["mc", "letsplay", "youtube"] },
  gerand: { subs: 6400000, platform: "YouTube", genre: "Игры", tags: ["youtube", "letsplay"] },
  coffi: { subs: 6100000, platform: "YouTube", genre: "Игры", tags: ["letsplay", "youtube"] },
  helix: { subs: 5800000, platform: "YouTube", genre: "Игры", tags: ["letsplay", "mc", "youtube"] },
  buster: { subs: 5200000, platform: "Twitch", genre: "Шоу", tags: ["king", "charisma", "flex", "clips", "host"] },
  evelone: { subs: 4900000, platform: "Twitch", genre: "Игры", tags: ["king", "cs", "cyber", "host"] },
  deepins: { subs: 4600000, platform: "Twitch", genre: "Игры", tags: ["king", "audience", "chat", "sleep"] },
  bratishkin: { subs: 4300000, platform: "Twitch", genre: "Чат", tags: ["king", "chat", "ded", "audience"] },
  zubarev: { subs: 4050000, platform: "Twitch", genre: "IRL", tags: ["irl", "sleep", "flex", "fail"] },
  opka: { subs: 3820000, platform: "Twitch", genre: "Игры", tags: ["king", "mc", "clips", "audience", "fail"] },
  jesus: { subs: 3600000, platform: "YouTube", genre: "Обзоры", tags: ["ded", "letsplay", "dota", "host"] },
  utopia: { subs: 3420000, platform: "YouTube", genre: "Научпоп", tags: ["review", "youtube"] },
  usachev: { subs: 3250000, platform: "YouTube", genre: "Тревел", tags: ["review", "youtube", "show"] },
  badcomedian: { subs: 3100000, platform: "YouTube", genre: "Обзоры", tags: ["review", "youtube"] },
  stas: { subs: 2960000, platform: "YouTube", genre: "Обзоры", tags: ["review", "youtube"] },
  winderton: { subs: 2820000, platform: "YouTube", genre: "Истории", tags: ["youtube", "review"] },
  pozzi: { subs: 2690000, platform: "YouTube", genre: "Игры", tags: ["youtube", "review"] },
  yulik: { subs: 2560000, platform: "YouTube", genre: "Игры", tags: ["letsplay", "youtube"] },
  ivanzolo: { subs: 2440000, platform: "YouTube", genre: "Юмор", tags: ["clips", "style", "fail", "break"] },
  n3ko: { subs: 2330000, platform: "TikTok", genre: "Клипы", tags: ["clips", "break", "mc"] },
  satir: { subs: 2220000, platform: "YouTube", genre: "Юмор", tags: ["charisma", "agent", "host", "fail", "show"] },
  gubinho: { subs: 2110000, platform: "YouTube", genre: "Спорт", tags: ["irl", "sport"] },
  kussia: { subs: 2010000, platform: "Twitch", genre: "Чат", tags: ["clips", "tilt", "agent"] },
  gensyxa: { subs: 1920000, platform: "Twitch", genre: "Чат", tags: ["queen", "charisma", "style", "chat"] },
  tenderlybae: { subs: 1840000, platform: "Twitch", genre: "Чат", tags: ["queen", "style"] },
  dilara: { subs: 1760000, platform: "TikTok", genre: "Стиль", tags: ["queen", "style"] },
  morphe: { subs: 1680000, platform: "Twitch", genre: "Чат", tags: ["queen", "style"] },
  mafanya: { subs: 1610000, platform: "Twitch", genre: "Чат", tags: ["chat", "clips", "fail", "agent"] },
  strogo: { subs: 1540000, platform: "Twitch", genre: "CS", tags: ["cs", "cyber", "king", "tilt"] },
  frametamer: { subs: 1470000, platform: "YouTube", genre: "Шоу", tags: ["show", "collab", "agent"] },
  koresh: { subs: 1410000, platform: "YouTube", genre: "IRL", tags: ["irl", "chat", "collab", "host"] },
  paradeevich: { subs: 1350000, platform: "YouTube", genre: "IRL", tags: ["irl", "flex", "style"] },
  drake: { subs: 1290000, platform: "Twitch", genre: "Марафоны", tags: ["sleep", "chat", "break", "mc"] },
  sasavot: { subs: 1240000, platform: "Twitch", genre: "Чат", tags: ["king", "chat", "charisma", "audience"] },
  dangerlyoha: { subs: 1190000, platform: "Twitch", genre: "Чат", tags: ["king", "charisma", "chat", "break", "youtube"] },
  steel: { subs: 1140000, platform: "Twitch", genre: "IRL", tags: ["irl"] },
  leva: { subs: 1090000, platform: "YouTube", genre: "IRL", tags: ["irl", "break", "flex", "show"] },
  anar: { subs: 1045000, platform: "Twitch", genre: "IRL", tags: ["irl", "break", "style"] },
  kuertov: { subs: 1000000, platform: "YouTube", genre: "IRL", tags: ["break", "irl"] },
  t2x2: { subs: 960000, platform: "Twitch", genre: "Игры", tags: ["break", "chat", "letsplay", "mc"] },
  recrent: { subs: 925000, platform: "Twitch", genre: "Игры", tags: ["cs", "dota", "cyber", "letsplay"] },
  shadowkek: { subs: 890000, platform: "Twitch", genre: "CS", tags: ["cs", "cyber"] },
  rostik: { subs: 858000, platform: "Twitch", genre: "Дота", tags: ["dota", "tilt", "cyber"] },
  sky: { subs: 828000, platform: "Twitch", genre: "CS", tags: ["cs", "cyber"] },
  chopper: { subs: 799000, platform: "Twitch", genre: "CS", tags: ["cs", "cyber"] },
  dread: { subs: 772000, platform: "Twitch", genre: "Хоррор", tags: ["letsplay", "sleep", "tilt"] },
  silver: { subs: 746000, platform: "Twitch", genre: "Дота", tags: ["dota", "tilt", "ded"] },
  stray: { subs: 721000, platform: "Twitch", genre: "Дота", tags: ["dota", "ded"] },
  lixxx: { subs: 697000, platform: "YouTube", genre: "Шоу", tags: ["irl", "fail", "cs"] },
  guac: { subs: 674000, platform: "Twitch", genre: "Игры", tags: ["mc"] },
  mazel: { subs: 652000, platform: "YouTube", genre: "Музыка", tags: ["chat", "dota", "host", "music"] },
  ravshan: { subs: 631000, platform: "YouTube", genre: "IRL", tags: ["irl", "collab"] },
  gorilla: { subs: 611000, platform: "YouTube", genre: "IRL", tags: ["break", "irl"] },
  ragovsky: { subs: 592000, platform: "YouTube", genre: "Шоу", tags: ["show", "youtube", "host", "break", "collab"] },
  mellsher: { subs: 574000, platform: "YouTube", genre: "Музыка", tags: ["collab", "music"] },
  byowl: { subs: 556000, platform: "Twitch", genre: "Косплей", tags: ["queen", "style"] },
  korya: { subs: 539000, platform: "Twitch", genre: "Чат", tags: ["queen", "style"] },
  alina: { subs: 523000, platform: "Twitch", genre: "Косплей", tags: ["queen", "style"] },
  akuliych: { subs: 507000, platform: "YouTube", genre: "Музыка", tags: ["queen", "music"] },
  morphilina: { subs: 492000, platform: "Twitch", genre: "Чат", tags: ["queen"] },
  gaechka: { subs: 478000, platform: "Twitch", genre: "Чат", tags: ["queen"] },
  yuuechka: { subs: 464000, platform: "Twitch", genre: "Чат", tags: ["queen"] },
  iceicell: { subs: 451000, platform: "Twitch", genre: "Чат", tags: ["queen"] },
  melstroy: { subs: 438000, platform: "Kick", genre: "Хайп", tags: ["flex", "fail"] },
  stint: { subs: 426000, platform: "Twitch", genre: "Игры", tags: ["letsplay"] },
  nix: { subs: 414000, platform: "YouTube", genre: "Дота", tags: ["review", "dota"] },
  justns: { subs: 403000, platform: "YouTube", genre: "Шоу", tags: ["review", "show"] },
  oblomoff: { subs: 392000, platform: "YouTube", genre: "Еда", tags: ["review"] },
  warpath: { subs: 381000, platform: "YouTube", genre: "Обзоры", tags: ["review", "youtube"] },
  maddyson: { subs: 371000, platform: "Twitch", genre: "Чат", tags: ["ded", "chat"] },
  khovansky: { subs: 361000, platform: "YouTube", genre: "Шоу", tags: ["show", "music"] },
  dk: { subs: 351000, platform: "Twitch", genre: "Музыка", tags: ["music", "chat"] },
  kokoshka: { subs: 342000, platform: "YouTube", genre: "Влоги", tags: ["show", "irl"] },
  karina: { subs: 333000, platform: "Twitch", genre: "Чат", tags: ["queen"] },
  derzko: { subs: 324000, platform: "YouTube", genre: "IRL", tags: ["irl", "show"] },
  rozetked: { subs: 316000, platform: "YouTube", genre: "Обзоры", tags: ["review"] },
  droider: { subs: 308000, platform: "YouTube", genre: "Обзоры", tags: ["review"] },
  thebrain: { subs: 300000, platform: "YouTube", genre: "Научпоп", tags: ["review"] },
  chuck: { subs: 293000, platform: "YouTube", genre: "Обзоры", tags: ["review"] },
  wang: { subs: 286000, platform: "YouTube", genre: "Влоги", tags: ["show"] },
  niknegrey: { subs: 279000, platform: "YouTube", genre: "Шоу", tags: ["host", "king", "charisma", "agent", "youtube", "show"] }
};

const EXTRA_REAL = [
  { id: "buzova", name: "Ольга Бузова", nick: "Buzova", squad: "show", gender: "f", subs: 24000000, platform: "YouTube", genre: "Шоу", vibe: "Шоу, скандалы и огромная русскоязычная аудитория.", quote: "Если зал орёт, значит я в эфире." },
  { id: "kreed", name: "Егор Крид", nick: "Kreed", squad: "music", gender: "m", subs: 18000000, platform: "YouTube", genre: "Музыка", vibe: "Поп-звезда, клипы и вечный чарт.", quote: "Трек вышел — сезон тоже." },
  { id: "timati", name: "Тимати", nick: "Timati", squad: "music", gender: "m", subs: 15000000, platform: "YouTube", genre: "Музыка", vibe: "Музыка, бизнес и большая сцена.", quote: "Империя строится не за один клип." },
  { id: "milokhin", name: "Даня Милохин", nick: "Milokhin", squad: "tiktok", gender: "m", subs: 12000000, platform: "TikTok", genre: "Клипы", vibe: "TikTok-звезда, которую знает весь СНГ.", quote: "Один ролик — и ты уже в тренде." },
  { id: "karna", name: "Карнавал", nick: "KarnaVal", squad: "tiktok", gender: "f", subs: 11000000, platform: "TikTok", genre: "Клипы", vibe: "TikTok, стиль и свой большой фандом.", quote: "Образ готов. Голос тоже." },
  { id: "instasamka", name: "Инстасамка", nick: "Instasamka", squad: "music", gender: "f", subs: 9000000, platform: "YouTube", genre: "Музыка", vibe: "Треки, хайп и свой дерзкий прайм.", quote: "Если трек в чарте, статуэтка рядом." },
  { id: "klavakoka", name: "Клава Кока", nick: "KlavaKoka", squad: "music", gender: "f", subs: 8500000, platform: "YouTube", genre: "Музыка", vibe: "Поп, клипы и узнаваемый голос.", quote: "Сцена любит тех, кто не молчит." },
  { id: "miaboyka", name: "Миа Бойка", nick: "MiaBoyka", squad: "music", gender: "f", subs: 7800000, platform: "YouTube", genre: "Музыка", vibe: "Хайп-поп и свой большой YouTube.", quote: "Громко — значит заметно." },
  { id: "ivleeva", name: "Настя Ивлеева", nick: "Ivleeva", squad: "show", gender: "f", subs: 7400000, platform: "YouTube", genre: "Шоу", vibe: "Шоу, юмор и большая русскоязычная сцена.", quote: "Если смешно, значит залетело." },
  { id: "galich", name: "Ида Галич", nick: "Galich", squad: "show", gender: "f", subs: 6900000, platform: "YouTube", genre: "Шоу", vibe: "Интервью, юмор и свой YouTube-вайб.", quote: "Сначала разговор, потом хайп." },
  { id: "hardplay", name: "Хард Плей", nick: "HardPlay", squad: "youtube", gender: "m", subs: 5600000, platform: "YouTube", genre: "Игры", vibe: "Летсплеи и олдскульный YouTube.", quote: "Ещё одна серия — и спать." },
  { id: "slivki", name: "Сливки Шоу", nick: "SlivkiShow", squad: "youtube", gender: "m", subs: 5400000, platform: "YouTube", genre: "Юмор", vibe: "Скетчи и свой узнаваемый юмор.", quote: "Если смешно — ролик мой." },
  { id: "macan", name: "MACAN", nick: "MACAN", squad: "music", gender: "m", subs: 5100000, platform: "YouTube", genre: "Музыка", vibe: "Треки, которые крутит весь чат.", quote: "Чат уже знает припев." },
  { id: "zivert", name: "Zivert", nick: "Zivert", squad: "music", gender: "f", subs: 4700000, platform: "YouTube", genre: "Музыка", vibe: "Поп-сцена и большие клипы.", quote: "Клип вышел — зал уже поёт." },
  { id: "monetochka", name: "Монеточка", nick: "Monetochka", squad: "music", gender: "f", subs: 4300000, platform: "YouTube", genre: "Музыка", vibe: "Свой голос и своя большая аудитория.", quote: "Песня важнее шума." },
  { id: "morgen", name: "Моргенштерн", nick: "Morgenshtern", squad: "music", gender: "m", subs: 4000000, platform: "YouTube", genre: "Музыка", vibe: "Хайп, клипы и вечный скандальный прайм.", quote: "Если тихо — это не мой сезон." },
  { id: "basta", name: "Баста", nick: "Basta", squad: "music", gender: "m", subs: 3700000, platform: "YouTube", genre: "Музыка", vibe: "Рэп-сцена и большая русскоязычная аудитория.", quote: "Сначала текст, потом корона." },
  { id: "oxxxymiron", name: "Oxxxymiron", nick: "Oxxxymiron", squad: "music", gender: "m", subs: 3400000, platform: "YouTube", genre: "Музыка", vibe: "Баттлы, тексты и свой культ.", quote: "Слово может быть громче крика." },
  { id: "noize", name: "Noize MC", nick: "NoizeMC", squad: "music", gender: "m", subs: 3100000, platform: "YouTube", genre: "Музыка", vibe: "Концерты, тексты и своя сцена.", quote: "Зал поёт вместе со мной." },
  { id: "littlebig", name: "Little Big", nick: "LittleBig", squad: "music", gender: "m", subs: 2800000, platform: "YouTube", genre: "Музыка", vibe: "Клипы, которые разлетаются по всему СНГ.", quote: "Странно — значит заметно." },
  { id: "eldzhey", name: "Элджей", nick: "Eldzhey", squad: "music", gender: "m", subs: 2500000, platform: "YouTube", genre: "Музыка", vibe: "Рэп, клипы и свой прайм.", quote: "Трек зашёл — чат уже мой." },
  { id: "scriptonite", name: "Скриптонит", nick: "Scriptonite", squad: "music", gender: "m", subs: 2200000, platform: "YouTube", genre: "Музыка", vibe: "Казахстанская сцена и большой русскоязычный чарт.", quote: "Сначала звук, потом хайп." },
  { id: "jahkhalib", name: "Jah Khalib", nick: "JahKhalib", squad: "music", gender: "m", subs: 2000000, platform: "YouTube", genre: "Музыка", vibe: "Хиты, которые знает весь СНГ.", quote: "Припев уже в чате." },
  { id: "miyagi", name: "Miyagi", nick: "Miyagi", squad: "music", gender: "m", subs: 1850000, platform: "YouTube", genre: "Музыка", vibe: "Дуэтная сцена и свой узнаваемый звук.", quote: "Трек тихий, а зал громкий." },
  { id: "bigbabytape", name: "Big Baby Tape", nick: "BigBabyTape", squad: "music", gender: "m", subs: 1600000, platform: "YouTube", genre: "Музыка", vibe: "Новая школа и свой фандом.", quote: "Если бит качает, сезон мой." },
  { id: "kizaru", name: "Kizaru", nick: "Kizaru", squad: "music", gender: "m", subs: 1450000, platform: "YouTube", genre: "Музыка", vibe: "Свой культ и своя волна.", quote: "Меня либо любят, либо включают снова." },
  { id: "gonefludd", name: "GONE.Fludd", nick: "GoneFludd", squad: "music", gender: "m", subs: 1300000, platform: "YouTube", genre: "Музыка", vibe: "Клауд-рэп и свой большой чат.", quote: "Облако тоже умеет орать." },
  { id: "face", name: "FACE", nick: "FACE", squad: "music", gender: "m", subs: 1150000, platform: "YouTube", genre: "Музыка", vibe: "Рэп, клипы и свой прайм.", quote: "Если трек в тренде, я рядом." },
  { id: "pharaoh", name: "Pharaoh", nick: "Pharaoh", squad: "music", gender: "m", subs: 980000, platform: "YouTube", genre: "Музыка", vibe: "Тёмная сцена и свой культ.", quote: "Сначала вайб, потом статуэтка." },
  { id: "lsp", name: "ЛСП", nick: "LSP", squad: "music", gender: "m", subs: 860000, platform: "YouTube", genre: "Музыка", vibe: "Белорусская сцена и большой русскоязычный чат.", quote: "Песня уже ушла в народ." },
  { id: "maxkorzh", name: "Макс Корж", nick: "MaxKorzh", squad: "music", gender: "m", subs: 740000, platform: "YouTube", genre: "Музыка", vibe: "Стадионы, Беларусь и свой культ.", quote: "Зал поёт громче колонок." },
  { id: "niletto", name: "Niletto", nick: "Niletto", squad: "music", gender: "m", subs: 620000, platform: "YouTube", genre: "Музыка", vibe: "Поп-хиты и свой YouTube.", quote: "Если припев простой, его орёт весь зал." },
  { id: "jony", name: "JONY", nick: "JONY", squad: "music", gender: "m", subs: 540000, platform: "YouTube", genre: "Музыка", vibe: "Лирика и свой большой фандом.", quote: "Тихий трек тоже может взять зал." },
  { id: "hammali", name: "HammAli", nick: "HammAli", squad: "music", gender: "m", subs: 480000, platform: "YouTube", genre: "Музыка", vibe: "Дуэтная поп-сцена.", quote: "Хит не спрашивает разрешения." },
  { id: "navai", name: "Navai", nick: "Navai", squad: "music", gender: "m", subs: 430000, platform: "YouTube", genre: "Музыка", vibe: "Поп-рэп и свой чарт.", quote: "Сначала трек, потом корона." },
  { id: "poperechny", name: "Даня Поперечный", nick: "Poperechny", squad: "show", gender: "m", subs: 390000, platform: "YouTube", genre: "Стендап", vibe: "Стендап и свой большой YouTube.", quote: "Если зал смеётся, я уже победил." },
  { id: "ptushkin", name: "Антон Птушкин", nick: "Ptushkin", squad: "youtube", gender: "m", subs: 350000, platform: "YouTube", genre: "Тревел", vibe: "Украинский тревел-YouTube, который смотрит весь СНГ.", quote: "Мир большой, а ролик всё равно мой." },
  { id: "labelcom", name: "LABELCOM", nick: "LABELCOM", squad: "show", gender: "m", subs: 310000, platform: "YouTube", genre: "Шоу", vibe: "Подкасты и шоу русскоязычной сцены.", quote: "Сначала разговор, потом хайп." }
];

const GEN_FIRST = ["Ника", "Лера", "Марк", "Тимур", "Соня", "Артём", "Мира", "Глеб", "Кира", "Рома", "Ева", "Даня", "Алина", "Саша", "Полина", "Илья", "Варя", "Матвей", "Лиза", "Егор"];
const GEN_LAST = ["Нова", "Рейв", "Кэш", "Вайб", "Шторм", "Пиксель", "Лайт", "Дрифт", "Фокус", "Бит", "Спарк", "Квест", "Норд", "Флейм", "Скай", "Роут", "Прайм", "Эхо", "Глитч", "Вектор"];
const PLATFORMS = ["Twitch", "YouTube", "TikTok", "Kick"];
const GENRES = ["IRL", "Игры", "Юмор", "Музыка", "Спорт", "Авто"];
const GEN_SQUADS = ["solo", "irl", "youtube", "queens", "cs", "show", "tiktok", "kick", "music", "sport", "auto", "freak", "hazyaeva"];
const TAG_BY_GENRE = {
  IRL: ["irl", "flex", "fail"],
  Игры: ["letsplay", "cs", "dota", "mc", "cyber"],
  Юмор: ["clips", "fail", "chat"],
  Музыка: ["music", "style"],
  Спорт: ["sport", "irl"],
  Авто: ["auto", "flex"]
};

function mulberry32(seed) {
  let t = seed >>> 0;
  return function rand() {
    t += 0x6D2B79F5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function hashSeed(value) {
  const str = String(value);
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function tierOf(rank) {
  if (rank <= 15) return "LEGENDARY";
  if (rank <= 80) return "EPIC";
  if (rank <= 250) return "RARE";
  return "RISING";
}

function enrichReal(person) {
  const meta = REAL_META[person.id] || { subs: 270000, platform: "YouTube", genre: "Шоу", tags: ["show"] };
  return {
    ...person,
    subs: meta.subs,
    platform: meta.platform,
    genre: meta.genre,
    tags: meta.tags,
    real: true
  };
}

SLAY.BASE_PEOPLE = SLAY.PEOPLE.map((person) => ({ ...person }));

SLAY.generateFullRoster = function generateFullRoster() {
  const known = SLAY.BASE_PEOPLE.map(enrichReal);
  EXTRA_REAL.forEach((item) => {
    if (!known.some((p) => p.id === item.id)) {
      known.push({
        ...item,
        photo: "",
        tags: item.genre === "Музыка" ? ["music", "style"] : item.genre === "Клипы" ? ["clips", "break"] : ["show", "youtube"],
        real: true
      });
    }
  });
  known.sort((a, b) => b.subs - a.subs);

  const used = new Set(known.map((p) => p.id));
  const generated = [];
  const need = 500 - known.length;
  let n = 0;
  while (known.length + generated.length < 500) {
    const first = GEN_FIRST[n % GEN_FIRST.length];
    const last = GEN_LAST[Math.floor(n / GEN_FIRST.length) % GEN_LAST.length];
    const suffix = n >= GEN_FIRST.length * GEN_LAST.length ? String(n) : "";
    const name = `${first} ${last}${suffix}`;
    const id = `gen-${n + 1}`;
    if (!used.has(id)) {
      const genre = GENRES[n % GENRES.length];
      const platform = PLATFORMS[n % PLATFORMS.length];
      generated.push({
        id,
        name,
        nick: `${first}${last}${suffix}`.replace(/\s/g, ""),
        squad: GEN_SQUADS[n % GEN_SQUADS.length],
        photo: "",
        gender: n % 3 === 0 ? "f" : "m",
        vibe: `${genre}-автор из СНГ на ${platform}. Свой чат, свой прайм и шанс выстрелить в номинациях.`,
        quote: "Меня ещё не все знают. Но сезон длинный.",
        subs: Math.round(268000 - ((generated.length + 1) / Math.max(need, 1)) * 188000),
        platform,
        genre,
        tags: TAG_BY_GENRE[genre],
        real: false
      });
      used.add(id);
    }
    n += 1;
  }

  const roster = [...known, ...generated]
    .sort((a, b) => b.subs - a.subs)
    .slice(0, 500)
    .map((person, index) => ({
      ...person,
      rank: index + 1,
      tier: tierOf(index + 1)
    }));

  for (let i = 1; i < roster.length; i += 1) {
    if (roster[i].subs >= roster[i - 1].subs) roster[i].subs = roster[i - 1].subs - 1;
  }
  return roster;
};

SLAY.mulberry32 = mulberry32;
SLAY.hashSeed = hashSeed;
SLAY.tierOf = tierOf;
SLAY.CATALOG = SLAY.generateFullRoster();
SLAY.PEOPLE = SLAY.CATALOG;
SLAY.PLAYABLE_IDS = ["niknegrey", ...SLAY.CATALOG.filter((p) => p.id !== "niknegrey").map((p) => p.id)];

SLAY.NOM_TAGS = {
  king: ["king", "charisma", "chat"],
  queen: ["queen"],
  break: ["break"],
  shoes: ["agent", "fail", "clips"],
  tilt: ["tilt", "cs", "dota"],
  irl: ["irl"],
  charisma: ["charisma", "chat"],
  flex: ["flex"],
  clips: ["clips"],
  agent: ["agent"],
  cyber: ["cyber", "cs"],
  sleep: ["sleep"],
  ded: ["ded"],
  youtube: ["youtube"],
  chat: ["chat"],
  cs: ["cs"],
  dota: ["dota"],
  mc: ["mc"],
  collab: ["collab", "show"],
  style: ["style", "queen"],
  fail: ["fail"],
  audience: ["audience"],
  host: ["host", "show"],
  minecraftshow: ["show"],
  letsplay: ["letsplay"],
  review: ["review"],
  donat: ["audience", "chat", "king"],
  drama: ["fail", "agent", "charisma"],
  memebreak: ["clips", "break"],
  twitchchat: ["chat", "king"],
  ytclip: ["clips", "youtube"],
  business: ["flex", "youtube", "show"],
  tiktokopen: ["clips", "break"],
  loyal: ["collab", "chat"],
  nerves: ["tilt", "cs", "dota"],
  podcast: ["host", "show", "chat"]
};

SLAY.rebuildCatalog = function rebuildCatalog(edits = {}, extras = []) {
  const base = SLAY.generateFullRoster().map((person) => ({ ...person, ...(edits[person.id] || {}) }));
  extras.forEach((extra) => {
    if (!base.some((p) => p.id === extra.id)) base.push({ ...extra, real: false, round: true });
  });
  const roster = base.sort((a, b) => (b.subs || 0) - (a.subs || 0)).map((person, index) => ({
    ...person,
    rank: index + 1,
    tier: person.tier || tierOf(index + 1)
  }));
  for (let i = 1; i < roster.length; i += 1) {
    if (roster[i].subs >= roster[i - 1].subs) roster[i].subs = roster[i - 1].subs - 1;
  }
  SLAY.CATALOG = roster;
  SLAY.PEOPLE = roster;
  SLAY.PLAYABLE_IDS = ["niknegrey", ...roster.filter((p) => p.id !== "niknegrey").map((p) => p.id)];
  return roster;
};

SLAY.BASE_NOMINATIONS = SLAY.NOMINATIONS.map((nom) => ({
  ...nom,
  nominees: nom.nominees.map((row) => ({ ...row }))
}));

function pickUnique(rand, pool, count, taken) {
  const bag = pool.filter((id) => !taken.has(id));
  const out = [];
  while (out.length < count && bag.length) {
    const idx = Math.floor(rand() * bag.length);
    out.push(bag.splice(idx, 1)[0]);
  }
  return out;
}

SLAY.applySeason = function applySeason(seed) {
  const rand = mulberry32(hashSeed(seed));
  const catalog = SLAY.CATALOG;
  SLAY.NOMINATIONS = SLAY.BASE_NOMINATIONS.map((base) => {
    const nom = { ...base, nominees: base.nominees.map((row) => ({ ...row })) };
    if (nom.type === "person") {
      const tags = SLAY.NOM_TAGS[nom.id] || [];
      const baseIds = base.nominees.map((row) => row.id);
      const thematic = catalog.filter((p) => (p.tags || []).some((tag) => tags.includes(tag))).map((p) => p.id);
      const dark = catalog.filter((p) => p.rank >= 61).map((p) => p.id);
      const taken = new Set();
      const keep = pickUnique(rand, baseIds, 5, taken);
      keep.forEach((id) => taken.add(id));
      const extra = pickUnique(rand, thematic.length ? thematic : baseIds, 3, taken);
      extra.forEach((id) => taken.add(id));
      const horses = pickUnique(rand, dark, 2, taken);
      horses.forEach((id) => taken.add(id));
      let ids = [...keep, ...extra, ...horses];
      if (ids.length < 10) ids = ids.concat(pickUnique(rand, catalog.map((p) => p.id), 10 - ids.length, taken));
      ids = ids.slice(0, 10);
      const votes = ids.map(() => Math.round(118000 + rand() * 92000));
      votes.sort((a, b) => b - a);
      for (let i = votes.length - 1; i > 0; i -= 1) {
        const j = Math.floor(rand() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      nom.nominees = ids.map((id, i) => ({ id, votes: votes[i] + Math.round(rand() * 4000) }));
    } else {
      const votes = nom.nominees.map((row) => Math.round(row.votes * (0.72 + rand() * 0.55)));
      nom.nominees = nom.nominees.map((row, i) => ({ ...row, votes: votes[i] }));
    }
    return nom;
  });
  SLAY.SEASON_EVENTS = [
    "Сквады получили скрытый бонус к стартовым голосам.",
    "В чат ушёл слух о тайном фаворите жюри.",
    "Тёмные лошадки внезапно попали в объективы.",
    "Один из топов потерял часть голосов после ночного эфира."
  ].sort(() => rand() - 0.5);
  return SLAY.NOMINATIONS;
};

SLAY.newSeasonSeed = function newSeasonSeed(prev) {
  let seed = "";
  do {
    seed = `s${Date.now().toString(36)}${Math.floor(Math.random() * 1e9).toString(36)}`;
  } while (seed === prev);
  return seed;
};
