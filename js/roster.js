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
};

const POP_NOW = {
  a4: 61, kuplinov: 68, edison: 64, eeoneguy: 52, litvin: 74, maslennikov: 71, plus100500: 58, marmok: 55, jove: 49,
  exile: 90, brian: 66, wylsa: 63, fixeye: 57, gerand: 54, coffi: 60, helix: 59, buster: 96, evelone: 93, deepins: 88,
  bratishkin: 86, zubarev: 84, opka: 92, jesus: 62, utopia: 67, usachev: 65, badcomedian: 70, stas: 64, winderton: 58,
  pozzi: 61, yulik: 50, ivanzolo: 73, n3ko: 81, satir: 85, gubinho: 72, kussia: 83, gensyxa: 87, tenderlybae: 80,
  dilara: 78, morphe: 82, mafanya: 84, strogo: 79, frametamer: 77, koresh: 86, paradeevich: 80, drake: 76,
  sasavot: 89, dangerlyoha: 91, steel: 74, leva: 75, anar: 78, kuertov: 73, t2x2: 77, buzova: 69, kreed: 72,
  timati: 60, milokhin: 70, karna: 74, instasamka: 76, klavakoka: 71, lololoshka: 66, kompot: 63, mamix: 68
};

const PLATFORM_REACH = { YouTube: 1, TikTok: 1.34, Twitch: 0.63, Kick: 0.49 };

SLAY.popularityOf = function popularityOf(person) {
  if (!person) return 40;
  if (Number.isFinite(Number(person.pop))) return Math.max(1, Math.min(100, Math.round(Number(person.pop))));
  if (POP_NOW[person.id]) return POP_NOW[person.id];
  const roll = hashSeed(`${person.id || person.name}-pop`) % 100;
  if (person.real) return 56 + (roll % 22);
  return 26 + (roll % 38);
};

SLAY.audienceScaleOf = function audienceScaleOf(person) {
  if (!person) return 0;
  const reach = PLATFORM_REACH[person.platform] || 0.82;
  const wobble = 0.9 + (hashSeed(`${person.id || person.name}-scale`) % 19) / 100;
  return Math.max(1000, Math.round((person.subs || 0) * reach * wobble));
};

SLAY.rankRoster = function rankRoster(roster) {
  roster.forEach((person) => {
    if (!Number.isFinite(Number(person.pop))) person.pop = SLAY.popularityOf(person);
    person.scale = SLAY.audienceScaleOf(person);
  });
  [...roster].sort((a, b) => (b.subs || 0) - (a.subs || 0) || String(a.id).localeCompare(String(b.id))).forEach((person, index) => {
    person.rank = index + 1;
    person.rankSubs = index + 1;
    person.tier = tierOf(index + 1);
  });
  [...roster].sort((a, b) => SLAY.popularityOf(b) - SLAY.popularityOf(a) || (b.scale || 0) - (a.scale || 0) || (b.subs || 0) - (a.subs || 0)).forEach((person, index) => {
    person.rankPop = index + 1;
  });
  [...roster].sort((a, b) => (b.scale || 0) - (a.scale || 0) || (b.subs || 0) - (a.subs || 0)).forEach((person, index) => {
    person.rankScale = index + 1;
  });
  return roster;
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
  { id: "labelcom", name: "Лейблком", nick: "LABELCOM", squad: "show", gender: "m", subs: 310000, platform: "YouTube", genre: "Шоу", vibe: "Подкасты и шоу русскоязычной сцены.", quote: "Сначала разговор, потом хайп." },
  { id: "klap", name: "Катя Клэп", nick: "KateClapp", squad: "youtube", gender: "f", subs: 7200000, platform: "YouTube", genre: "Влоги", vibe: "Русскоязычные влоги и свой большой YouTube.", quote: "Сначала история, потом хайп." },
  { id: "spilberg", name: "Саша Спилберг", nick: "SashaSpilberg", squad: "youtube", gender: "f", subs: 6100000, platform: "YouTube", genre: "Влоги", vibe: "Влоги, музыка и русскоязычная аудитория.", quote: "Кадр готов. Зал тоже." },
  { id: "maryanaro", name: "Марьяна Ро", nick: "MaryanaRo", squad: "youtube", gender: "f", subs: 5800000, platform: "YouTube", genre: "Влоги", vibe: "Влоги и свой русскоязычный фандом.", quote: "Если искренне, значит залетело." },
  { id: "sobolev", name: "Николай Соболев", nick: "Sobolev", squad: "youtube", gender: "m", subs: 5200000, platform: "YouTube", genre: "Шоу", vibe: "Шоу и разборы русскоязычного YouTube.", quote: "Сначала факт, потом корона." },
  { id: "amiran", name: "Амиран Сардаров", nick: "Amiran", squad: "youtube", gender: "m", subs: 4900000, platform: "YouTube", genre: "Влоги", vibe: "Дневник хача и большой русскоязычный YouTube.", quote: "Если честно, чат остаётся." },
  { id: "davydych", name: "Эрик Давидыч", nick: "Davidych", squad: "auto", gender: "m", subs: 4500000, platform: "YouTube", genre: "Авто", vibe: "Автоблог, который смотрит весь СНГ.", quote: "Сначала мотор, потом голос." },
  { id: "larin", name: "Ларин", nick: "Larin", squad: "show", gender: "m", subs: 2800000, platform: "YouTube", genre: "Шоу", vibe: "Русскоязычные шоу и свой громкий YouTube.", quote: "Если зал орёт, выпуск удался." },
  { id: "brb", name: "Биг Рашн Босс", nick: "BigRussianBoss", squad: "show", gender: "m", subs: 2100000, platform: "YouTube", genre: "Шоу", vibe: "Шоу и русскоязычный юмор.", quote: "Сначала панч, потом статуэтка." },
  { id: "thisman", name: "Стас Давыдов", nick: "ThisIsHorosho", squad: "youtube", gender: "m", subs: 3300000, platform: "YouTube", genre: "Юмор", vibe: "This is Хорошо и свой русскоязычный YouTube.", quote: "Если смешно, ролик мой." },
  { id: "mamix", name: "Мамикс", nick: "Mamix", squad: "youtube", gender: "m", subs: 9800000, platform: "YouTube", genre: "Челленджи", vibe: "Челленджи и огромная русскоязычная аудитория.", quote: "Если челлендж, то на весь зал." },
  { id: "himan", name: "Хаймен", nick: "HiMan", squad: "youtube", gender: "m", subs: 4100000, platform: "YouTube", genre: "Челленджи", vibe: "Челленджи русскоязычного YouTube.", quote: "Ещё один дубль — и ролик готов." },
  { id: "adam", name: "Адам Томас", nick: "AdamThomas", squad: "youtube", gender: "m", subs: 1500000, platform: "YouTube", genre: "Влоги", vibe: "Влоги на русском и свой YouTube.", quote: "Сначала кадр, потом хайп." },
  { id: "gladkiy", name: "Гладкий", nick: "Gladkiy", squad: "show", gender: "m", subs: 890000, platform: "YouTube", genre: "Шоу", vibe: "Русскоязычные шоу и свой чат.", quote: "Если живо, значит моё." },
  { id: "dkincc", name: "Даня Комков", nick: "DK", squad: "youtube", gender: "m", subs: 760000, platform: "YouTube", genre: "Влоги", vibe: "Влоги русскоязычного YouTube.", quote: "Сначала история, потом голос." },
  { id: "paramount", name: "Парампампам", nick: "Parampampam", squad: "youtube", gender: "m", subs: 1250000, platform: "YouTube", genre: "Игры", vibe: "Игровой русскоязычный YouTube.", quote: "Ещё одна катка — и спать." },
  { id: "frost", name: "Фрост", nick: "Frost", squad: "youtube", gender: "m", subs: 2400000, platform: "YouTube", genre: "Игры", vibe: "Майнкрафт и русскоязычный YouTube.", quote: "Сервер жив, пока я в кадре." },
  { id: "lololoshka", name: "Лололошка", nick: "Lololoshka", squad: "youtube", gender: "m", subs: 9800000, platform: "YouTube", genre: "Игры", vibe: "Майнкрафт-сериалы, которые смотрит весь СНГ.", quote: "Серия вышла — сезон тоже." },
  { id: "kompot", name: "Компот", nick: "Kompot", squad: "youtube", gender: "m", subs: 8700000, platform: "YouTube", genre: "Игры", vibe: "Майнкрафт и огромная русскоязычная аудитория.", quote: "Если смешно детям, ролик мой." },
  { id: "evgexa", name: "Евгеха", nick: "Evgexa", squad: "youtube", gender: "m", subs: 1900000, platform: "YouTube", genre: "Игры", vibe: "Игровой русскоязычный YouTube.", quote: "Ещё одна серия." },
  { id: "demaster", name: "Демастер", nick: "Demaster", squad: "youtube", gender: "m", subs: 1700000, platform: "YouTube", genre: "Игры", vibe: "Игры и русскоязычный чат.", quote: "Сначала катка, потом хайп." },
  { id: "zakviel", name: "Заквиель", nick: "Zakviel", squad: "youtube", gender: "m", subs: 3100000, platform: "YouTube", genre: "Игры", vibe: "Майнкрафт и русскоязычный YouTube.", quote: "Мир большой, а серия моя." },
  { id: "dushnila", name: "Душнила", nick: "Dushnila", squad: "youtube", gender: "m", subs: 2100000, platform: "YouTube", genre: "Игры", vibe: "Майнкрафт-шоу русскоязычного YouTube.", quote: "Если душно, значит честно." },
  { id: "nerkin", name: "Неркин", nick: "Nerkin", squad: "youtube", gender: "m", subs: 5400000, platform: "YouTube", genre: "Игры", vibe: "Майнкрафт и свой большой фандом.", quote: "Сервер не спит." },
  { id: "pwgood", name: "Пугод", nick: "PWGood", squad: "youtube", gender: "m", subs: 6200000, platform: "YouTube", genre: "Игры", vibe: "Майнкрафт-приключения на русском.", quote: "Если история цепляет, зал остаётся." },
  { id: "deb", name: "Деб", nick: "Deb", squad: "youtube", gender: "m", subs: 2800000, platform: "YouTube", genre: "Игры", vibe: "Игровой русскоязычный YouTube.", quote: "Ещё один ролик — и точно всё." },
  { id: "windy31", name: "Винди", nick: "Windy31", squad: "youtube", gender: "m", subs: 7400000, platform: "YouTube", genre: "Игры", vibe: "Хорроры и русскоязычный YouTube.", quote: "Если страшно, выпуск удался." },
  { id: "pozitiv", name: "Позитив", nick: "Pozitiv", squad: "youtube", gender: "m", subs: 1600000, platform: "YouTube", genre: "Игры", vibe: "Игры и русскоязычный чат.", quote: "Сначала победа, потом хайп." },
  { id: "alexboyko", name: "Алекс Бойко", nick: "AlexBoyko", squad: "youtube", gender: "m", subs: 980000, platform: "YouTube", genre: "Игры", vibe: "Игровой русскоязычный YouTube.", quote: "Катка закрыта." },
  { id: "seledka", name: "Селёдка", nick: "Seledka", squad: "solo", gender: "m", subs: 420000, platform: "Twitch", genre: "Игры", vibe: "Русскоязычный игровой стример.", quote: "Чат дома." },
  { id: "lasqa", name: "Ласка", nick: "Lasqa", squad: "queens", gender: "f", subs: 680000, platform: "Twitch", genre: "Чат", vibe: "Русскоязычный Just Chatting.", quote: "Корона любит спокойных." },
  { id: "olyashaa", name: "Оляша", nick: "Olyashaa", squad: "queens", gender: "f", subs: 910000, platform: "Twitch", genre: "Чат", vibe: "Стримы и русскоязычный чат.", quote: "Если чат живой, эфир мой." },
  { id: "fruktozka", name: "Фруктозка", nick: "Fruktozka", squad: "queens", gender: "f", subs: 370000, platform: "Twitch", genre: "Чат", vibe: "Русскоязычные стримы.", quote: "Сначала вайб, потом голос." },
  { id: "gennady", name: "Геннадий Горин", nick: "GennadyGorin", squad: "show", gender: "m", subs: 1100000, platform: "YouTube", genre: "Юмор", vibe: "Русскоязычный юмор и шоу.", quote: "Если смешно, зал мой." },
  { id: "usachev2", name: "Антон Лапенко", nick: "Lapenko", squad: "show", gender: "m", subs: 2600000, platform: "YouTube", genre: "Юмор", vibe: "Скетчи, которые знает весь русскоязычный YouTube.", quote: "Образ готов." },
  { id: "kharlamov", name: "Гарик Харламов", nick: "Kharlamov", squad: "show", gender: "m", subs: 1800000, platform: "YouTube", genre: "Юмор", vibe: "Юмор и большая русскоязычная сцена.", quote: "Если зал смеётся, я уже в плюсе." },
  { id: "dorohov", name: "Денис Дорохов", nick: "Dorohov", squad: "show", gender: "m", subs: 1400000, platform: "YouTube", genre: "Юмор", vibe: "Шоу и русскоязычный юмор.", quote: "Сначала шутка, потом корона." },
  { id: "zhuravlev", name: "Игорь Журавлёв", nick: "Zhuravlev", squad: "show", gender: "m", subs: 720000, platform: "YouTube", genre: "Шоу", vibe: "Подкасты и русскоязычные шоу.", quote: "Сначала разговор." },
  { id: "label2", name: "Вписка", nick: "Vpiska", squad: "show", gender: "m", subs: 1600000, platform: "YouTube", genre: "Шоу", vibe: "Подкасты русскоязычной сцены.", quote: "Вопрос важнее хайпа." },
  { id: "plusstudio", name: "Плюс Студия", nick: "PlusStudio", squad: "show", gender: "m", subs: 640000, platform: "YouTube", genre: "Шоу", vibe: "Русскоязычные шоу и интервью.", quote: "Сначала гость, потом клип." },
  { id: "chbd", name: "Что было дальше", nick: "CHBD", squad: "show", gender: "m", subs: 2900000, platform: "YouTube", genre: "Шоу", vibe: "Шоу, которое смотрит весь СНГ.", quote: "Если история дикая, выпуск мой." },
  { id: "impro", name: "Импровизация", nick: "Impro", squad: "show", gender: "m", subs: 2100000, platform: "YouTube", genre: "Шоу", vibe: "Импровизационное русскоязычное шоу.", quote: "Сцена живая." },
  { id: "kvn", name: "КВН Live", nick: "KVN", squad: "show", gender: "m", subs: 1300000, platform: "YouTube", genre: "Юмор", vibe: "Русскоязычный юмор большой сцены.", quote: "Зал уже смеётся." },
  { id: "label3", name: "Азамат Мусагалиев", nick: "Musagaliev", squad: "show", gender: "m", subs: 990000, platform: "YouTube", genre: "Юмор", vibe: "Юмор и русскоязычные шоу.", quote: "Если точно, значит смешно." },
  { id: "dorokhov2", name: "Сергей Матвиенко", nick: "Matvienko", squad: "show", gender: "m", subs: 870000, platform: "YouTube", genre: "Шоу", vibe: "Подкасты и русскоязычный юмор.", quote: "Сначала панч." },
  { id: "shastun", name: "Антон Шастун", nick: "Shastun", squad: "show", gender: "m", subs: 1750000, platform: "YouTube", genre: "Шоу", vibe: "Шоу и русскоязычный YouTube.", quote: "Если живо, выпуск мой." },
  { id: "pozov", name: "Дмитрий Позов", nick: "Pozov", squad: "show", gender: "m", subs: 1680000, platform: "YouTube", genre: "Шоу", vibe: "Шоу и свой русскоязычный чат.", quote: "Сначала игра, потом хайп." },
  { id: "gladvalakas", name: "Глад Валакас", nick: "GladValakas", squad: "solo", gender: "m", subs: 780000, platform: "YouTube", genre: "Шоу", vibe: "Русскоязычный хайп и свой культ.", quote: "Если громко, значит я." },
  { id: "s1mple", name: "Симпл", nick: "s1mple", squad: "cs", gender: "m", subs: 1900000, platform: "Twitch", genre: "CS", vibe: "Украинская CS-легенда русскоязычной сцены.", quote: "Раунд закрыт." },
  { id: "electro", name: "Электроник", nick: "electroNic", squad: "cs", gender: "m", subs: 620000, platform: "Twitch", genre: "CS", vibe: "CS и русскоязычные шоу-матчи.", quote: "Сначала аим." },
  { id: "perfecto", name: "Перфекто", nick: "Perfecto", squad: "cs", gender: "m", subs: 410000, platform: "Twitch", genre: "CS", vibe: "CS русскоязычного СНГ.", quote: "Карта моя." },
  { id: "hobbit", name: "Хоббит", nick: "Hobbit", squad: "cs", gender: "m", subs: 380000, platform: "Twitch", genre: "CS", vibe: "Казахстанская CS-сцена.", quote: "Сначала вход." },
  { id: "nafany", name: "Нафаня", nick: "nafany", squad: "cs", gender: "m", subs: 450000, platform: "Twitch", genre: "CS", vibe: "Русскоязычный CS.", quote: "Раунд ещё не закончен." },
  { id: "sh1ro", name: "Широ", nick: "sh1ro", squad: "cs", gender: "m", subs: 520000, platform: "Twitch", genre: "CS", vibe: "CS и русскоязычный чат.", quote: "Тихо, но точно." },
  { id: "donk", name: "Донк", nick: "donk", squad: "cs", gender: "m", subs: 860000, platform: "Twitch", genre: "CS", vibe: "Новая русскоязычная CS-звезда.", quote: "Если стреляю, раунд мой." },
  { id: "m0nesy", name: "Монеси", nick: "m0NESY", squad: "cs", gender: "m", subs: 740000, platform: "Twitch", genre: "CS", vibe: "Русскоязычная CS-сцена.", quote: "Сначала пик." },
  { id: "jl", name: "Джейэл", nick: "jL", squad: "cs", gender: "m", subs: 330000, platform: "Twitch", genre: "CS", vibe: "CS СНГ.", quote: "Катка закрыта." },
  { id: "b1t", name: "Бит", nick: "b1t", squad: "cs", gender: "m", subs: 360000, platform: "Twitch", genre: "CS", vibe: "Украинский CS русскоязычной сцены.", quote: "Сначала фраг." },
  { id: "yekindar", name: "Екиндар", nick: "YEKINDAR", squad: "cs", gender: "m", subs: 290000, platform: "Twitch", genre: "CS", vibe: "CS русскоязычного комьюнити.", quote: "Вход мой." },
  { id: "dota_solo", name: "Соло", nick: "Solo", squad: "solo", gender: "m", subs: 640000, platform: "Twitch", genre: "Дота", vibe: "Дота русскоязычной сцены.", quote: "Фонтан не спит." },
  { id: "dendi", name: "Денди", nick: "Dendi", squad: "solo", gender: "m", subs: 890000, platform: "Twitch", genre: "Дота", vibe: "Украинская дота-легенда.", quote: "Мид мой." },
  { id: "puppey", name: "Паппи", nick: "Puppey", squad: "solo", gender: "m", subs: 410000, platform: "Twitch", genre: "Дота", vibe: "Дота СНГ.", quote: "Сначала драфт." },
  { id: "noone", name: "Нун", nick: "No[o]ne", squad: "solo", gender: "m", subs: 370000, platform: "Twitch", genre: "Дота", vibe: "Русскоязычная дота.", quote: "Если мид, то мой." },
  { id: "ramzes", name: "Рамзес", nick: "Ramzes", squad: "solo", gender: "m", subs: 450000, platform: "Twitch", genre: "Дота", vibe: "Дота и русскоязычный чат.", quote: "Катка ещё жива." },
  { id: "alohadance", name: "Алоха", nick: "AlohaDance", squad: "solo", gender: "m", subs: 980000, platform: "Twitch", genre: "Дота", vibe: "Дота-стримы на русском.", quote: "Если смешно, чат остаётся." },
  { id: "ns", name: "Яторо", nick: "Yatoro", squad: "solo", gender: "m", subs: 560000, platform: "Twitch", genre: "Дота", vibe: "Русскоязычная дота-сцена.", quote: "Сначала фарм." },
  { id: "torontotokyo", name: "Торонто", nick: "TorontoTokyo", squad: "solo", gender: "m", subs: 720000, platform: "Twitch", genre: "Дота", vibe: "Дота-хайп на русском.", quote: "Если ор, значит катка." },
  { id: "just_ns2", name: "Найс", nick: "Nice", squad: "solo", gender: "m", subs: 280000, platform: "Twitch", genre: "Игры", vibe: "Русскоязычный игровой стример.", quote: "Чат дома." },
];

const FOREIGN_BLOCK = ["mrbeast", "mr beast", "ishowspeed", "pewdiepie", "kaicenat", "kai cenat", "adin ross", "pokimane"];
const GEN_FIRST = ["Ника", "Лера", "Марк", "Тимур", "Соня", "Артём", "Мира", "Глеб", "Кира", "Рома", "Ева", "Даня", "Алина", "Саша", "Полина", "Илья", "Варя", "Матвей", "Лиза", "Егор"];
const GEN_LAST = ["Иванов", "Петров", "Смирнов", "Кузнецов", "Попов", "Соколов", "Лебедев", "Козлов", "Новиков", "Морозов", "Волков", "Соловьёв", "Васильев", "Зайцев", "Павлов", "Семёнов", "Голубев", "Виноградов", "Богданов", "Воробьёв"];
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
  let known = SLAY.BASE_PEOPLE.map(enrichReal);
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
  known = known.filter((person) => {
    const hay = `${person.id} ${person.name} ${person.nick}`.toLowerCase();
    return !FOREIGN_BLOCK.some((bad) => hay.includes(bad));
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
        vibe: `Русскоязычный ${genre.toLowerCase()}-автор из СНГ на ${platform}. Свой чат, свой прайм и шанс выстрелить в номинациях.`,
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
    .map((person) => ({
      ...person,
      pop: SLAY.popularityOf(person)
    }));

  for (let i = 1; i < roster.length; i += 1) {
    if (roster[i].subs >= roster[i - 1].subs) roster[i].subs = roster[i - 1].subs - 1;
  }
  return SLAY.rankRoster(roster);
};

SLAY.mulberry32 = mulberry32;
SLAY.hashSeed = hashSeed;
SLAY.tierOf = tierOf;
SLAY.CATALOG = SLAY.generateFullRoster();
SLAY.PEOPLE = SLAY.CATALOG;
  SLAY.PLAYABLE_IDS = SLAY.CATALOG.map((p) => p.id);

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
  SLAY.rankRoster(roster);
  SLAY.CATALOG = roster;
  SLAY.PEOPLE = roster;
  SLAY.PLAYABLE_IDS = roster.map((p) => p.id);
  return roster;
};

SLAY.BASE_NOMINATIONS = SLAY.NOMINATIONS.map((nom) => ({
  ...nom,
  nominees: nom.nominees.map((row) => ({ ...row }))
}));

const VOTE_CURVE = [100, 74, 58, 48, 41, 35, 30, 26, 23, 20, 17.5, 15.5, 13.5, 12, 10.5, 9.2, 8, 7, 6, 5];

function spreadNominationVotes(nominees, rand) {
  const sorted = [...nominees].sort((a, b) => b.votes - a.votes);
  const peak = 248000;
  return sorted.map((row, index) => {
    const weight = VOTE_CURVE[index] || 4;
    const jitter = 0.99 + rand() * 0.02;
    return { ...row, votes: Math.max(8000, Math.round(peak * (weight / 100) * jitter)) };
  });
}

function pickUnique(rand, pool, count, taken) {
  const bag = pool.filter((id) => !taken.has(id));
  const out = [];
  while (out.length < count && bag.length) {
    const idx = Math.floor(rand() * bag.length);
    out.push(bag.splice(idx, 1)[0]);
  }
  return out;
}

function fillSpecialNomination(nom, rand, catalog) {
  const need = 20 - nom.nominees.length;
  if (need <= 0) return;
  const ranked = [...catalog].sort((a, b) => SLAY.popularityOf(b) - SLAY.popularityOf(a) || (b.subs || 0) - (a.subs || 0));
  if (nom.type === "squad") {
    SLAY.SQUAD_ENTRIES = SLAY.SQUAD_ENTRIES.filter((squad) => !String(squad.id).startsWith("sq-gen-"));
    const used = new Set(SLAY.SQUAD_ENTRIES.flatMap((squad) => squad.members));
    const pool = ranked.filter((person) => !used.has(person.id));
    for (let i = 0; i < need && pool.length >= 3; i += 1) {
      const members = pool.splice(0, 3);
      const squad = {
        id: `sq-gen-${i + 1}`,
        name: `СБОРНАЯ ${members[0].name.toUpperCase()}`,
        captain: members[0].id,
        members: members.map((person) => person.id),
        votes: Math.round(72000 - i * 1800 + rand() * 2400)
      };
      SLAY.SQUAD_ENTRIES.push(squad);
      nom.nominees.push({ id: squad.id, votes: squad.votes });
    }
  }
  if (nom.type === "duo") {
    SLAY.DUOS = SLAY.DUOS.filter((duo) => !String(duo.id).startsWith("duo-gen-"));
    const used = new Set(SLAY.DUOS.flatMap((duo) => [duo.a, duo.b]));
    const pool = ranked.filter((person) => !used.has(person.id));
    for (let i = 0; i < need && pool.length >= 2; i += 1) {
      const a = pool.shift();
      const b = pool.shift();
      const duo = {
        id: `duo-gen-${i + 1}`,
        a: a.id,
        b: b.id,
        label: `${a.name} × ${b.name}`,
        votes: Math.round(78000 - i * 1700 + rand() * 2200)
      };
      SLAY.DUOS.push(duo);
      nom.nominees.push({ id: duo.id, votes: duo.votes });
    }
  }
  if (nom.type === "meme") {
    SLAY.MEMES = SLAY.MEMES.filter((meme) => !String(meme.id).startsWith("meme-gen-"));
    const used = new Set(SLAY.MEMES.map((meme) => meme.person));
    const pool = ranked.filter((person) => !used.has(person.id));
    for (let i = 0; i < need && pool.length; i += 1) {
      const person = pool.shift();
      const meme = {
        id: `meme-gen-${i + 1}`,
        person: person.id,
        quote: person.quote || `${person.name} снова в чате`,
        votes: Math.round(76000 - i * 1600 + rand() * 2000)
      };
      SLAY.MEMES.push(meme);
      nom.nominees.push({ id: meme.id, votes: meme.votes });
    }
  }
  if (nom.type === "track") {
    SLAY.TRACKS = SLAY.TRACKS.filter((track) => !String(track.id).startsWith("tr-gen-"));
    const used = new Set(SLAY.TRACKS.map((track) => track.id));
    const pool = ranked.filter((person) => (person.tags || []).includes("music") || person.squad === "music" || SLAY.popularityOf(person) >= 60);
    for (let i = 0; i < need && pool.length; i += 1) {
      const person = pool.shift();
      const track = {
        id: `tr-gen-${i + 1}`,
        person: person.id,
        title: `${person.name} — Сезонный трек`,
        votes: Math.round(74000 - i * 1500 + rand() * 2000)
      };
      if (used.has(track.id)) continue;
      SLAY.TRACKS.push(track);
      nom.nominees.push({ id: track.id, votes: track.votes });
    }
  }
}

SLAY.applySeason = function applySeason(seed) {
  const rand = mulberry32(hashSeed(seed));
  const catalog = SLAY.CATALOG;
  SLAY.SQUAD_ENTRIES = SLAY.SQUAD_ENTRIES.filter((squad) => !String(squad.id).startsWith("sq-gen-"));
  SLAY.DUOS = SLAY.DUOS.filter((duo) => !String(duo.id).startsWith("duo-gen-"));
  SLAY.MEMES = SLAY.MEMES.filter((meme) => !String(meme.id).startsWith("meme-gen-"));
  SLAY.TRACKS = SLAY.TRACKS.filter((track) => !String(track.id).startsWith("tr-gen-"));
  SLAY.NOMINATIONS = SLAY.BASE_NOMINATIONS.map((base) => {
    const nom = { ...base, nominees: base.nominees.map((row) => ({ ...row })) };
    if (nom.type === "person") {
      const tags = SLAY.NOM_TAGS[nom.id] || [];
      const scored = catalog.filter((person) => nom.id !== "queen" || person.gender === "f").map((person) => {
        const tagHit = tags.length && (person.tags || []).some((tag) => tags.includes(tag));
        const baseHit = base.nominees.some((row) => row.id === person.id);
        const pop = SLAY.popularityOf(person);
        const reach = Math.log10(Math.max(10000, person.subs || 10000)) * 8;
        const score = (pop * 12 + reach) * (tags.length ? (tagHit ? 1.35 : 0.42) : 1) + (baseHit ? 18 : 0);
        return { id: person.id, score, rank: person.rank || 999, pop };
      }).sort((a, b) => b.score - a.score);
      const leaders = scored.slice(0, 16).map((row) => row.id);
      const taken = new Set(leaders);
      const darkPool = scored.filter((row) => row.pop >= 55 && row.rank >= 20 && !taken.has(row.id)).map((row) => row.id);
      const horses = pickUnique(rand, darkPool, 4, taken);
      let ids = [...leaders, ...horses];
      if (ids.length < 20) ids = ids.concat(pickUnique(rand, scored.map((row) => row.id), 20 - ids.length, new Set(ids)));
      ids = ids.slice(0, 20);
      nom.nominees = ids.map((id) => {
        const person = catalog.find((item) => item.id === id);
        const pop = SLAY.popularityOf(person);
        const votes = Math.round((48000 + pop * 1450 + Math.log10(Math.max(10000, person?.subs || 10000)) * 4200) * (0.9 + rand() * 0.16));
        return { id, votes: horses.includes(id) ? Math.round(votes * 0.38) : votes };
      });
    } else {
      const votes = nom.nominees.map((row) => Math.round(row.votes * (0.72 + rand() * 0.55)));
      nom.nominees = nom.nominees.map((row, i) => ({ ...row, votes: votes[i] }));
      fillSpecialNomination(nom, rand, catalog);
    }
    nom.nominees = spreadNominationVotes(nom.nominees, rand);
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
