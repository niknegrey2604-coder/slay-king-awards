window.SLAY = window.SLAY || {};

SLAY.SQUADS.world = { id: "world", name: "МИРОВАЯ СЦЕНА", color: "#7CFFB2", glow: "rgba(124,255,178,.4)" };
SLAY.SQUADS.tiktok = { id: "tiktok", name: "TIKTOK", color: "#FF4D8D", glow: "rgba(255,77,141,.4)" };
SLAY.SQUADS.kick = { id: "kick", name: "KICK", color: "#53FC18", glow: "rgba(83,252,24,.35)" };
SLAY.SQUADS.music = { id: "music", name: "МУЗЫКА", color: "#C084FC", glow: "rgba(192,132,252,.4)" };
SLAY.SQUADS.sport = { id: "sport", name: "СПОРТ", color: "#38BDF8", glow: "rgba(56,189,248,.4)" };
SLAY.SQUADS.auto = { id: "auto", name: "АВТО", color: "#FB7185", glow: "rgba(251,113,133,.4)" };

const REAL_META = {
  mrbeast: { subs: 358000000, platform: "YouTube", genre: "Челленджи", tags: ["flex", "youtube", "show"] },
  a4: { subs: 46200000, platform: "YouTube", genre: "Челленджи", tags: ["flex", "youtube", "show", "audience"] },
  ishowspeed: { subs: 41200000, platform: "YouTube", genre: "IRL", tags: ["irl", "youtube", "clips"] },
  kuplinov: { subs: 16800000, platform: "YouTube", genre: "Игры", tags: ["letsplay", "ded", "youtube", "mc"] },
  edison: { subs: 15400000, platform: "YouTube", genre: "Игры", tags: ["mc", "letsplay", "youtube", "audience"] },
  eeoneguy: { subs: 14100000, platform: "YouTube", genre: "Игры", tags: ["ded", "youtube", "letsplay"] },
  litvin: { subs: 12800000, platform: "YouTube", genre: "IRL", tags: ["irl", "flex", "youtube", "show"] },
  maslennikov: { subs: 11600000, platform: "YouTube", genre: "Шоу", tags: ["youtube", "show", "flex"] },
  plus100500: { subs: 10900000, platform: "YouTube", genre: "Юмор", tags: ["ded", "youtube", "review"] },
  marmok: { subs: 9800000, platform: "YouTube", genre: "Игры", tags: ["letsplay", "youtube", "clips"] },
  jove: { subs: 9100000, platform: "YouTube", genre: "Игры", tags: ["ded", "youtube", "letsplay"] },
  pewdiepie: { subs: 8700000, platform: "YouTube", genre: "Игры", tags: ["youtube", "letsplay", "ded"] },
  exile: { subs: 8200000, platform: "YouTube", genre: "Челленджи", tags: ["youtube", "flex", "show", "irl", "king"] },
  brian: { subs: 7600000, platform: "YouTube", genre: "Юмор", tags: ["youtube", "letsplay", "clips"] },
  wylsa: { subs: 7100000, platform: "YouTube", genre: "Обзоры", tags: ["review", "youtube", "ded"] },
  fixeye: { subs: 6800000, platform: "YouTube", genre: "Игры", tags: ["mc", "letsplay", "youtube"] },
  gerand: { subs: 6400000, platform: "YouTube", genre: "Игры", tags: ["youtube", "letsplay"] },
  coffi: { subs: 6100000, platform: "YouTube", genre: "Игры", tags: ["letsplay", "youtube"] },
  helix: { subs: 5800000, platform: "YouTube", genre: "Игры", tags: ["letsplay", "mc", "youtube"] },
  kaicenat: { subs: 5500000, platform: "Twitch", genre: "IRL", tags: ["irl", "chat", "youtube"] },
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
  { id: "mrbeast", name: "MrBeast", nick: "MrBeast", squad: "world", gender: "m", vibe: "Мировой король челленджей и безумных бюджетов.", quote: "Если приз большой, зал уже орёт." },
  { id: "ishowspeed", name: "IShowSpeed", nick: "IShowSpeed", squad: "world", gender: "m", vibe: "Мировой IRL-ураган и вечный клип.", quote: "Скорость важнее тишины." },
  { id: "pewdiepie", name: "PewDiePie", nick: "PewDiePie", squad: "world", gender: "m", vibe: "Легенда YouTube, которую знает весь мир.", quote: "Прайм можно пересматривать бесконечно." },
  { id: "kaicenat", name: "Kai Cenat", nick: "KaiCenat", squad: "world", gender: "m", vibe: "Мировой стример, который собирает стадионы чата.", quote: "Чат — это тоже сцена." }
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
  if (rank <= 60) return "EPIC";
  if (rank <= 150) return "RARE";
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

SLAY.generateFullRoster = function generateFullRoster() {
  const known = SLAY.PEOPLE.map(enrichReal);
  EXTRA_REAL.forEach((item) => {
    if (!known.some((p) => p.id === item.id)) known.push(enrichReal({ ...item, photo: "" }));
  });
  known.sort((a, b) => b.subs - a.subs);

  const used = new Set(known.map((p) => p.id));
  const generated = [];
  const need = 300 - known.length;
  let n = 0;
  while (known.length + generated.length < 300) {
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
        vibe: `${genre}-автор на ${platform}. Свой чат, свой прайм и шанс выстрелить в номинациях.`,
        quote: "Меня ещё не все знают. Но сезон длинный.",
        subs: Math.round(268000 - ((generated.length + 1) / Math.max(need, 1)) * 148000),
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
  review: ["review"]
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
