(() => {
  const SAVE_KEY = "slay-king-awards-v4";
  const LEGACY_SAVE_KEY = "slay-king-awards-v3";
  const LAST_SEED_KEY = "slay-king-last-seed";
  const FAME_KEY = "slay-king-fame-v3";
  let squadById = {};
  let duoById = {};
  let memeById = {};
  let trackById = {};
  let nomById = {};
  let NOM_COUNT = SLAY.NOMINATIONS.length;
  function refreshMaps() {
    squadById = Object.fromEntries(SLAY.SQUAD_ENTRIES.map((s) => [s.id, s]));
    duoById = Object.fromEntries(SLAY.DUOS.map((d) => [d.id, d]));
    memeById = Object.fromEntries(SLAY.MEMES.map((m) => [m.id, m]));
    trackById = Object.fromEntries(SLAY.TRACKS.map((t) => [t.id, t]));
    nomById = Object.fromEntries(SLAY.NOMINATIONS.map((n) => [n.id, n]));
    NOM_COUNT = SLAY.NOMINATIONS.length;
  }
  refreshMaps();

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const SEARCH_ALIASES = {
    satir: "сатир satyr шабельников",
    dangerlyoha: "денжер лёха леха dangerlyoha danger",
    ragovsky: "раговский роговский ragovsky влад",
    opka: "пятёрка пятерка 5opka",
    buster: "бустер buster",
    evelone: "эвелон evelone",
    exile: "эксайл exile",
    gensyxa: "генсуха gensyxa",
    maslennikov: "масленников дима",
    utopia: "утопия utopia",
    wylsa: "вилсаком wylsacom wylsa",
    kuplinov: "куплинов kuplinov",
    a4: "а4 влад a4",
    litvin: "литвин litvin",
    jesus: "иисус jesusavgn",
    mazel: "мазеллов mazel",
    n3ko: "некоглай n3ko",
    ivanzolo: "золо иван",
    eeoneguy: "ивангай eeoneguy",
    edison: "эдисон edison",
    helix: "хелин hellyeahplay",
    coffi: "коффи coffi",
    usachev: "усачев usachev",
    oblomoff: "обломов oblomoff",
    justns: "джаст just ns",
    nix: "никс nix",
    marmok: "мармок marmok",
    warpath: "варпач warpath",
    jove: "джов jove",
    maddyson: "мэддисон maddyson",
    khovansky: "хованский khovansky",
    yulik: "юлик yulik",
    dk: "даня кашин dk",
    stas: "стас ай как просто",
    pozzi: "поззи pozzi",
    gerand: "геранд gerand",
    fixeye: "фиксай fixeye",
    winderton: "виндертон winderton",
    plus100500: "плюс сто 100500",
    badcomedian: "бэдкомедиан badcomedian",
    kokoshka: "кокошка kokoshka",
    karina: "карина karina",
    derzko: "дерзко derzko",
    rozetked: "розеткед rozetked",
    droider: "дроидер droider",
    thebrain: "брейн thebraindit",
    chuck: "чак chuck",
    wang: "ванг wang"
  };

  const defaultState = () => ({
    onboarded: false,
    onboardStep: 1,
    view: "home",
    nomFilter: "all",
    currentNom: "king",
    search: "",
    catalogSearch: "",
    catalogSquad: "all",
    catalogPlatform: "all",
    catalogSort: "pop",
    catalogPage: 1,
    playSort: "pop",
    playPage: 1,
    ranksRev: 2,
    seasonSeed: "",
    soundOn: true,
    career: { subs: 120000, pop: 55, popReady: false, actions: 0, energy: 100, done: {} },
    bracket: null,
    fameSaved: false,
    profile: {
      kind: "real",
      personId: "",
      nickname: "",
      squad: "solo",
      gender: "m",
      dirs: ["chat", "show"],
      style: "hype",
      role: "nominee",
      avatar: ""
    },
    hype: 2400,
    hate: 18,
    loyalty: 72,
    karma: 55,
    votes: {},
    boosts: {},
    rankings: {},
    prevRanks: {},
    achievements: [],
    customPhotos: {},
    feed: [],
    loyalVotes: 0,
    duelWins: 0,
    duelStreak: 0,
    dilemmasDone: [],
    ceremonyDone: false,
    ceremonyIndex: 0,
    ceremonyResults: {},
    admin: false,
    npcs: [],
    social: { yt: 1200, tt: 860, tg: 540, energy: 100, tasks: 0 },
    studioLog: [],
    bloggerEdits: {},
    roundBloggers: [],
    liveSubs: {},
    subsDelta: 0,
    liveLeft: 10,
    liveTicks: 0,
    cooldowns: {},
    feedFilter: "all",
    feedOpen: "",
    battleWins: {},
    duelScore: {},
    nomSearch: "",
    startSubs: 279000,
    duelSeries: { step: 0, max: 20, done: false, log: [] },
    campaignUsed: {},
    voteWeight: {},
    logicRev: 13,
    customDuo: null,
    customTrack: null
  });

  let state = load();
  let feedTimer = null;
  let liveTimer = null;
  let liveClock = null;
  let dilemmaLock = false;
  let ceremonyBusy = false;

  function allPeople() {
    return [...SLAY.CATALOG, ...(state.npcs || [])];
  }

  function person(id) {
    if (id === "custom" && state?.profile?.kind === "custom") return currentPlayerPerson();
    return allPeople().find((p) => p.id === id);
  }

  function sortPeople(list, mode) {
    const copy = [...list];
    if (mode === "subs") return copy.sort((a, b) => (b.subs || 0) - (a.subs || 0) || (a.rankSubs || 999) - (b.rankSubs || 999));
    if (mode === "scale") return copy.sort((a, b) => SLAY.audienceScaleOf(b) - SLAY.audienceScaleOf(a) || (b.subs || 0) - (a.subs || 0));
    return copy.sort((a, b) => SLAY.popularityOf(b) - SLAY.popularityOf(a) || SLAY.audienceScaleOf(b) - SLAY.audienceScaleOf(a) || (b.subs || 0) - (a.subs || 0));
  }

  function topRank(person, mode) {
    if (!person) return "—";
    if (mode === "subs") return person.rankSubs || person.rank || "—";
    if (mode === "scale") return person.rankScale || "—";
    return person.rankPop || "—";
  }

  function topFilters(active, attr) {
    return `<div class="top-filters">
      <button class="btn ${active === "subs" ? "btn-gold" : "btn-ghost"}" type="button" data-${attr}="subs">Топ по подписчикам</button>
      <button class="btn ${active === "pop" ? "btn-gold" : "btn-ghost"}" type="button" data-${attr}="pop">Топ по популярности</button>
      <button class="btn ${active === "scale" ? "btn-gold" : "btn-ghost"}" type="button" data-${attr}="scale">Топ по масштабу аудитории</button>
    </div>`;
  }

  function rerankCatalog() {
    SLAY.rankRoster(SLAY.CATALOG);
    SLAY.PEOPLE = SLAY.CATALOG;
    SLAY.PLAYABLE_IDS = SLAY.CATALOG.map((p) => p.id);
  }

  function syncCatalog(s) {
    SLAY.rebuildCatalog(s.bloggerEdits || {}, s.roundBloggers || []);
    Object.entries(s.liveSubs || {}).forEach(([id, subs]) => {
      const person = SLAY.CATALOG.find((item) => item.id === id);
      if (person) person.subs = Number(subs) || person.subs;
    });
    rerankCatalog();
  }

  function injectRoundBloggers(s) {
    (s.roundBloggers || []).forEach((blogger) => {
      SLAY.NOMINATIONS.forEach((nom) => {
        if (nom.type !== "person") return;
        if (!["king", "break", "tiktokopen", "clips"].includes(nom.id)) return;
        if (nom.nominees.some((row) => row.id === blogger.id)) return;
        nom.nominees.push({ id: blogger.id, votes: 98000 });
      });
    });
  }

  function bootSeason(s) {
    if (!s.seasonSeed) s.seasonSeed = SLAY.newSeasonSeed(localStorage.getItem(LAST_SEED_KEY));
    localStorage.setItem(LAST_SEED_KEY, s.seasonSeed);
    syncCatalog(s);
    SLAY.applySeason(s.seasonSeed);
    injectRoundBloggers(s);
    refreshMaps();
    return seedRankings(s);
  }

  function load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY) || localStorage.getItem(LEGACY_SAVE_KEY);
      if (!raw) return bootSeason(defaultState());
      const parsed = JSON.parse(raw);
      const base = defaultState();
      if (parsed.ranksRev !== 2) {
        parsed.playSort = "pop";
        parsed.catalogSort = "pop";
        parsed.ranksRev = 2;
      }
      return bootSeason({
        ...base,
        ...parsed,
        profile: { ...base.profile, ...(parsed.profile || {}) },
        social: { ...base.social, ...(parsed.social || {}) },
        career: { ...base.career, ...(parsed.career || {}), done: { ...(parsed.career?.done || {}) } },
        npcs: parsed.npcs || [],
        bloggerEdits: parsed.bloggerEdits || {},
        roundBloggers: parsed.roundBloggers || [],
        liveSubs: parsed.liveSubs || {},
        cooldowns: parsed.cooldowns || {},
        battleWins: parsed.battleWins || {},
        duelScore: parsed.duelScore || {},
        campaignUsed: parsed.campaignUsed || {},
        voteWeight: parsed.voteWeight || {},
        duelSeries: parsed.duelSeries || { step: 0, max: 20, done: false, log: [] },
        startSubs: parsed.startSubs || 279000
      });
    } catch {
      return bootSeason(defaultState());
    }
  }

  function save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch {
      toast("Память браузера переполнена, но игра продолжается");
    }
  }

  function seedRankings(s) {
    SLAY.NOMINATIONS.forEach((nom) => {
      const nextIds = nom.nominees.map((n) => n.id).join("|");
      const curIds = (s.rankings[nom.id] || []).map((n) => n.id).join("|");
      if (!s.rankings[nom.id] || s.rankings[nom.id].length !== nom.nominees.length || curIds !== nextIds) {
        s.rankings[nom.id] = nom.nominees.map((n) => ({ id: n.id, votes: n.votes }));
      }
      if (!s.prevRanks[nom.id]) s.prevRanks[nom.id] = rankIds(s.rankings[nom.id]);
    });
    if (!s.feed.length) {
      s.feed = [
        { t: nowTime(), text: "Эфир SLAY KING открыт. Конверты запечатаны." },
        { t: nowTime(), text: `Чат ждёт твой вердикт. ${NOM_COUNT} номинаций, один сезон.` }
      ];
    }
    s.feed = (s.feed || []).map((item, index) => ({
      ...item,
      id: item.id || `legacy-${index}-${item.t || "feed"}`,
      likes: item.likes > 0 ? item.likes : 24 + ((index * 37) % 220),
      dislikes: item.dislikes || (index % 7),
      comments: item.comments || [],
      kind: item.kind || "all",
      likedByMe: !!item.likedByMe,
      dislikedByMe: !!item.dislikedByMe,
      dissReplied: !!item.dissReplied
    }));
    return s;
  }

  function nowTime() {
    return new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
  }

  function rankIds(list) {
    return [...list].sort((a, b) => b.votes - a.votes).map((x) => x.id);
  }

  function sortedNominees(nomId) {
    return [...(state.rankings[nomId] || [])].sort((a, b) => b.votes - a.votes);
  }

  function totalVotes(nomId) {
    return (state.rankings[nomId] || []).reduce((sum, n) => sum + n.votes, 0) || 1;
  }

  function squadMeta(id) {
    return SLAY.SQUADS[id] || SLAY.SQUADS.solo;
  }

  function svgAvatar(name, squadId, tier = "RISING") {
    const squad = squadMeta(squadId);
    const frame = { LEGENDARY: "#F5C542", EPIC: "#C084FC", RARE: "#22D3EE", RISING: "#E4E4E7" }[tier] || "#E4E4E7";
    const initials = (name || "SK").replace(/[^A-Za-zА-Яа-яЁё0-9]/g, "").slice(0, 2).toUpperCase() || "SK";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${squad.color}"/><stop offset="1" stop-color="#070709"/></linearGradient></defs>
      <rect width="300" height="300" rx="36" fill="#0f0f14"/>
      <rect x="8" y="8" width="284" height="284" rx="32" fill="none" stroke="${frame}" stroke-width="8"/>
      <rect x="18" y="18" width="264" height="264" rx="28" fill="url(#g)" opacity=".92"/>
      <circle cx="150" cy="118" r="54" fill="rgba(7,7,9,.35)"/>
      <text x="150" y="132" text-anchor="middle" font-size="42" font-family="Arial" fill="#fff" font-weight="700">${initials}</text>
      <text x="150" y="222" text-anchor="middle" font-size="16" font-family="Arial" fill="#fff">${squad.name}</text>
      <text x="150" y="252" text-anchor="middle" font-size="14" font-family="Arial" fill="${frame}">${tier}</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function photoOfPerson(p) {
    if (!p) return svgAvatar("SK", "solo");
    if (state.customPhotos[p.id]) return state.customPhotos[p.id];
    if (p.id === "custom" && state.profile.avatar) return state.profile.avatar;
    if (p.photo) return p.photo;
    if (p.id) return `avatars/${p.id}.jpg`;
    return svgAvatar(p.name, p.squad, p.tier);
  }

  function fallbackOfPerson(p) {
    return svgAvatar(p?.name || "SK", p?.squad || "solo", p?.tier || "RISING");
  }

  function imgPerson(p, cls = "") {
    const src = photoOfPerson(p);
    const fb = fallbackOfPerson(p);
    return `<img class="${cls}" src="${src}" alt="${p?.name || "участник"}" data-fallback="${fb}" data-png="${p?.id ? `avatars/${p.id}.png` : ""}" onerror="if(this.dataset.png && this.src.indexOf('.png')===-1){this.src=this.dataset.png;return;} this.onerror=null;this.src=this.dataset.fallback">`;
  }

  function nomineeView(nom, nomineeId) {
    if (nom.type === "squad") {
      const sq = squadById[nomineeId];
      const cap = person(sq.captain);
      return { title: sq.name, sub: `Капитан: ${cap?.name || "—"}`, photoHtml: imgPerson(cap, "rank-photo"), people: sq.members.map(person).filter(Boolean) };
    }
    if (nom.type === "duo") {
      const d = duoById[nomineeId] || state.customDuo;
      if (!d) return { title: nomineeId, sub: "Дуэт сезона", photoHtml: "", people: [] };
      const a = person(d.a);
      const b = person(d.b);
      return { title: d.label, sub: "Дуэт сезона", photoHtml: `<div class="duo-photos">${imgPerson(a)}${imgPerson(b)}</div>`, people: [a, b].filter(Boolean) };
    }
    if (nom.type === "meme") {
      const m = memeById[nomineeId];
      const p = person(m.person);
      return { title: m.quote, sub: p?.name || "", photoHtml: imgPerson(p, "rank-photo"), people: [p].filter(Boolean) };
    }
    if (nom.type === "track") {
      const t = trackById[nomineeId];
      const p = person(t.person);
      return { title: t.title, sub: p?.name || "трек", photoHtml: imgPerson(p, "rank-photo"), people: [p].filter(Boolean) };
    }
    const p = person(nomineeId);
    return { title: p?.name || nomineeId, sub: `${p?.nick || ""} · ${squadMeta(p?.squad).name}`, photoHtml: imgPerson(p, "rank-photo"), people: [p].filter(Boolean) };
  }

  function currentPlayerPerson() {
    if (state.profile.kind === "custom") {
      return {
        id: "custom",
        name: state.profile.nickname || "Новичок",
        nick: state.profile.nickname || "Новичок",
        squad: state.profile.squad,
        photo: state.profile.avatar || "",
        gender: state.profile.gender || "m",
        subs: state.career.subs || 120000,
        pop: state.career.pop || 55,
        tags: tagsForPlayer({ squad: state.profile.squad, tags: state.profile.dirs }),
        vibe: "Свой персонаж в сезоне SLAY KING.",
        quote: "Я пришёл не смотреть. Я пришёл забирать."
      };
    }
    return person(state.profile.personId) || SLAY.CATALOG[0];
  }

  function playerPhoto() {
    if (state.profile.avatar) return state.profile.avatar;
    return photoOfPerson(currentPlayerPerson());
  }

  function playerId() {
    return state.profile.kind === "custom" ? "custom" : state.profile.personId;
  }

  function isSelfEntry(nom, nomineeId) {
    if (state.profile.role !== "nominee") return false;
    const me = playerId();
    return nomineeView(nom, nomineeId).people.some((p) => p && p.id === me);
  }

  function toast(text, hot = false) {
    const wrap = $("#toasts");
    const el = document.createElement("div");
    el.className = hot ? "toast hot" : "toast";
    el.textContent = text;
    wrap.appendChild(el);
    if (hot) playTone("fanfare");
    setTimeout(() => el.remove(), hot ? 3600 : 2600);
  }

  function confettiBurst(big = false) {
    if (typeof confetti !== "function") return;
    confetti({ particleCount: big ? 180 : 80, spread: big ? 90 : 70, origin: { y: 0.7 }, colors: ["#F5C542", "#FF2E93", "#00F0FF", "#B6FF3B"] });
  }

  function shake() {
    document.body.classList.remove("shake");
    void document.body.offsetWidth;
    document.body.classList.add("shake");
  }

  function pushFeed(text, kind = "all") {
    state.feed.unshift({
      id: `f${Date.now()}${Math.floor(Math.random() * 999)}`,
      t: nowTime(),
      text,
      kind,
      likes: 18 + Math.floor(Math.random() * 240),
      dislikes: Math.floor(Math.random() * 18),
      comments: [],
      likedByMe: false,
      dislikedByMe: false,
      dissReplied: false
    });
    state.feed = state.feed.slice(0, 40);
  }

  function unlock(id) {
    if (state.achievements.includes(id)) return;
    state.achievements.push(id);
    const ach = SLAY.ACHIEVEMENTS.find((a) => a.id === id);
    if (ach) toast(`Ачивка: ${ach.name}`);
  }

  function clampStats() {
    state.hype = Math.max(0, Math.round(state.hype));
    state.hate = Math.max(0, Math.min(100, Math.round(state.hate)));
    state.loyalty = Math.max(0, Math.min(100, Math.round(state.loyalty)));
    state.karma = Math.max(0, Math.min(100, Math.round(state.karma)));
    state.career.energy = Math.max(0, Math.min(100, Math.round(state.career.energy ?? state.social.energy ?? 100)));
    state.social.energy = state.career.energy;
    if (state.hype >= 10000) unlock("hype10k");
  }

  function votedCount() {
    return Object.keys(state.votes).length;
  }

  function applyStyleBonus(base) {
    if (state.profile.style === "hype") return Math.round(base * 1.25);
    if (state.profile.style === "kind") return Math.round(base * 1.05);
    return base;
  }

  function votePower() {
    const subs = Math.max(10000, playerSubs());
    let power = Math.round(3600 + Math.sqrt(subs) * 0.55 + Math.min(state.hype || 0, 8000) * 0.08);
    if (state.profile.role === "judge") power = Math.round(power * 1.4);
    if (state.profile.style === "drama") power += 280;
    if (state.profile.style === "hype") power += 180;
    return Math.min(9000, power);
  }

  function reapplyPlayerInfluence() {
    state.voteWeight = {};
    Object.entries(state.votes || {}).forEach(([nomId, nomineeId]) => {
      const row = state.rankings[nomId]?.find((item) => item.id === nomineeId);
      if (!row) return;
      const power = votePower();
      row.votes += power;
      state.voteWeight[nomId] = power;
      if (state.boosts?.[nomId]) row.votes += power * 2;
    });
    Object.keys(state.campaignUsed || {}).forEach((key) => {
      const [kind, nomId, nomineeId] = key.split(":");
      const row = state.rankings[nomId]?.find((item) => item.id === nomineeId);
      if (!row) return;
      if (kind === "pr") row.votes += Math.round(votePower() * 0.85);
      if (kind === "leak") row.votes = Math.max(1000, row.votes - 16000);
    });
  }

  function popularityVotesOf(subs, pop) {
    const value = Math.max(10000, Number(subs) || 200000);
    const heat = Math.max(1, Math.min(100, Number(pop) || 50));
    return Math.round(36000 + heat * 1500 + Math.log10(value) * 3800);
  }

  function votesBelowTail(nomId) {
    const rows = sortedNominees(nomId);
    const tail = rows[rows.length - 1]?.votes || 18000;
    return Math.max(4000, Math.round(tail * 0.84));
  }

  function votesForPopSlot(nomId, pop, skipId) {
    const rows = sortedNominees(nomId).filter((row) => row.id !== skipId);
    if (!rows.length) return 80000;
    const slot = rows.filter((row) => SLAY.popularityOf(person(row.id)) > pop).length;
    const above = rows[slot - 1];
    const below = rows[slot];
    if (above && below) return Math.round((above.votes + below.votes) / 2);
    if (!above) return Math.round((rows[0].votes || 180000) * 1.08);
    return votesBelowTail(nomId);
  }

  function clampPop(value) {
    return Math.max(1, Math.min(100, Math.round(Number(value) || 1)));
  }

  function syncPlayerPop() {
    if (!state.career) state.career = { subs: 120000, pop: 55, popReady: false, actions: 0, energy: 100, done: {} };
    if (state.profile.kind === "custom") {
      state.career.pop = clampPop(state.career.pop || 55);
      state.career.popReady = true;
      return;
    }
    const personNow = currentPlayerPerson();
    if (!personNow) return;
    if (!state.career.popReady) {
      state.career.pop = clampPop(SLAY.popularityOf(personNow));
      state.career.popReady = true;
    } else {
      state.career.pop = clampPop(state.career.pop);
    }
    personNow.pop = state.career.pop;
  }

  function playerPop() {
    if (state.profile.kind === "custom") return clampPop(state.career.pop || 55);
    if (state.career?.popReady) return clampPop(state.career.pop);
    return SLAY.popularityOf(currentPlayerPerson());
  }

  function shiftPlayerPop(delta) {
    syncPlayerPop();
    const before = playerPop();
    state.career.pop = clampPop(before + delta);
    state.career.popReady = true;
    if (state.profile.kind !== "custom") {
      const personNow = currentPlayerPerson();
      if (personNow) personNow.pop = state.career.pop;
      rerankCatalog();
    }
    const gained = state.career.pop - before;
    if (gained) toast(`Популярность: ${gained > 0 ? "+" : ""}${gained}`);
  }

  const DIRECTIONS = [
    ["chat", "Стримы и чат"],
    ["youtube", "YouTube"],
    ["music", "Музыка"],
    ["cs", "CS"],
    ["dota", "Дота"],
    ["mc", "Minecraft"],
    ["irl", "IRL"],
    ["clips", "Клипы"],
    ["show", "Шоу"],
    ["review", "Обзоры"],
    ["queen", "Королева стрима"]
  ];

  function tagsForPlayer(personNow) {
    if (state.profile.kind === "custom" && (state.profile.dirs || []).length) {
      const dirs = [...state.profile.dirs];
      if ((state.profile.gender || "m") !== "f") return dirs.filter((tag) => tag !== "queen");
      return dirs;
    }
    if (personNow?.tags?.length) return personNow.tags;
    const bySquad = {
      queens: ["queen", "style"],
      cs: ["cs", "cyber"],
      irl: ["irl", "show"],
      youtube: ["youtube", "letsplay"],
      music: ["music", "style"],
      show: ["show", "host"],
      freak: ["king", "clips"],
      freakland: ["king", "clips", "mc"],
      host: ["host", "king"]
    };
    return bySquad[personNow?.squad] || ["show", "chat"];
  }

  function ensurePlayerInNominations() {
    if (!state.onboarded) return;
    const me = currentPlayerPerson();
    const myId = playerId();
    const mySubs = playerSubs();
    const tags = tagsForPlayer(me);
    SLAY.NOMINATIONS.forEach((nom) => {
      if (nom.type !== "person") return;
      const list = state.rankings[nom.id];
      if (!list?.length) return;
      const nomTags = SLAY.NOM_TAGS[nom.id] || [];
      const queenBlocked = nom.id === "queen" && (me.gender || state.profile.gender) !== "f";
      const relevant = !queenBlocked && (!nomTags.length || tags.some((tag) => nomTags.includes(tag)) || (nom.id === "king" && playerPop() >= 70));
      if (!relevant) {
        const row = list.find((item) => item.id === myId);
        if (!row) return;
        const replacement = SLAY.CATALOG
          .filter((candidate) => !list.some((item) => item.id === candidate.id))
          .filter((candidate) => !nomTags.length || (candidate.tags || []).some((tag) => nomTags.includes(tag)))
          .filter((candidate) => nom.id !== "queen" || candidate.gender === "f")
          .sort((a, b) => SLAY.popularityOf(b) - SLAY.popularityOf(a))[0];
        if (replacement) {
          row.id = replacement.id;
          row.votes = votesBelowTail(nom.id);
        }
        return;
      }
      let row = list.find((item) => item.id === myId);
      if (!row) {
        const weakest = [...list].sort((a, b) => a.votes - b.votes)[0];
        const weak = person(weakest.id);
        if (weak?.id === myId) return;
        if (mySubs < (weak?.subs || 0) * 0.85 && mySubs < 700000) return;
        weakest.id = myId;
        row = weakest;
      }
      const target = votesForPopSlot(nom.id, playerPop(), myId) + Math.round((state.hype || 0) * 2.4);
      if (row.votes < target) row.votes = target;
    });
  }

  function refreshNominationRosters() {
    SLAY.NOMINATIONS.forEach((nom) => {
      if (nom.type !== "person") return;
      const list = state.rankings[nom.id];
      if (!list || list.length < 2) return;
      const ranked = [...list].sort((a, b) => b.votes - a.votes);
      const last = ranked[ranked.length - 1];
      if (last.id === playerId()) return;
      const total = list.reduce((sum, row) => sum + row.votes, 0) || 1;
      const lastPerson = person(last.id);
      const taken = new Set(list.map((row) => row.id));
      const nomTags = SLAY.NOM_TAGS[nom.id] || [];
      const outsider = SLAY.CATALOG
        .filter((candidate) => !taken.has(candidate.id))
        .filter((candidate) => !nomTags.length || (candidate.tags || []).some((tag) => nomTags.includes(tag)))
        .filter((candidate) => nom.id !== "queen" || candidate.gender === "f")
        .sort((a, b) => SLAY.popularityOf(b) - SLAY.popularityOf(a))[0];
      const crushed = last.votes / total < 0.012;
      const outclassed = outsider && SLAY.popularityOf(outsider) > SLAY.popularityOf(lastPerson) + 8;
      if (outsider && (crushed || outclassed)) {
        const leaving = lastPerson?.name || last.id;
        last.id = outsider.id;
        last.votes = votesBelowTail(nom.id);
        if (Math.random() > 0.72) pushFeed(`${outsider.name} зашёл в «${nom.title}» вместо ${leaving}.`, "move");
      }
    });
  }

  function randomizeGuestNik() {}

  function ensureCustomSeasonEntries() {
    if (!state.onboarded) return;
    if (state.profile.kind === "custom") {
      const me = currentPlayerPerson();
      if (!state.customDuo) {
        const partner = [...SLAY.CATALOG]
          .filter((p) => SLAY.popularityOf(p) >= 74)
          .sort(() => Math.random() - 0.5)[0];
        if (partner) {
          state.customDuo = { id: "duo-custom", a: "custom", b: partner.id, label: `${me.name} × ${partner.name}`, votes: 128000 };
        }
      } else {
        state.customDuo.label = `${me.name} × ${person(state.customDuo.b)?.name || "партнёр"}`;
      }
      if (state.customDuo && !SLAY.DUOS.some((d) => d.id === "duo-custom")) SLAY.DUOS.push(state.customDuo);
      const duoNom = SLAY.NOMINATIONS.find((nom) => nom.id === "duo");
      if (duoNom && state.customDuo && !duoNom.nominees.some((row) => row.id === "duo-custom")) {
        const weakest = [...(state.rankings.duo || duoNom.nominees)].sort((a, b) => a.votes - b.votes)[0];
        if (weakest) weakest.id = "duo-custom";
        duoNom.nominees.push({ id: "duo-custom", votes: state.customDuo.votes });
      }
    }
    if (state.customTrack) {
      if (!SLAY.TRACKS.some((track) => track.id === "tr-custom")) SLAY.TRACKS.push(state.customTrack);
      const trackNom = SLAY.NOMINATIONS.find((nom) => nom.id === "track");
      if (trackNom && state.rankings.track && !state.rankings.track.some((row) => row.id === "tr-custom")) {
        const weakest = [...state.rankings.track].sort((a, b) => a.votes - b.votes)[0];
        if (weakest) weakest.id = "tr-custom";
      }
    }
    refreshMaps();
  }

  function setEnergy(value) {
    const next = Math.max(0, Math.min(100, Math.round(value)));
    state.career.energy = next;
    state.social.energy = next;
    return next;
  }

  function relatedSquadIds(nom, nomineeId) {
    return nomineeView(nom, nomineeId).people.map((p) => p.squad);
  }

  function castVote(nomId, nomineeId, boost = false) {
    const nom = nomById[nomId];
    if (!nom) return;
    if (isSelfEntry(nom, nomineeId)) {
      toast("За себя в этой номинации голосовать нельзя. Выбери другого.");
      return;
    }
    if (boost) {
      if (state.profile.role !== "judge") return toast("Буст x2 доступен главному судье.");
      if (state.votes[nomId] !== nomineeId) return toast("Сначала отдай голос этому фавориту.");
      if (state.boosts[nomId]) return toast("Буст уже стоит.");
      if (state.hype < 400) return toast("Не хватает хайпа на буст x2.");
      state.hype -= 400;
      state.boosts[nomId] = true;
      unlock("boost");
    } else if (state.votes[nomId] === nomineeId) {
      toast("Этот голос уже стоит.");
      return;
    } else if (state.votes[nomId]) {
      const prev = state.rankings[nomId].find((n) => n.id === state.votes[nomId]);
      const spent = state.voteWeight?.[nomId] || votePower();
      if (prev) prev.votes = Math.max(0, prev.votes - spent);
    }

    state.prevRanks[nomId] = rankIds(state.rankings[nomId]);
    const row = state.rankings[nomId].find((n) => n.id === nomineeId);
    const power = votePower();
    row.votes += power * (boost ? 2 : 1);
    if (!boost) {
      state.votes[nomId] = nomineeId;
      if (!state.voteWeight) state.voteWeight = {};
      state.voteWeight[nomId] = power;
    }

    if (state.profile.style === "drama") state.hate += 3;
    state.hype += applyStyleBonus(boost ? 120 : 90);
    clampStats();
    unlock("first-vote");
    if (votedCount() >= NOM_COUNT) unlock("all-votes");
    pushFeed(`Голос принят: ${nomineeView(nom, nomineeId).title} в номинации «${nom.title}».`);
    save();
    confettiBurst(false);
    render();
    maybeDilemma();
  }

  function maybeDilemma() {
    if (dilemmaLock || votedCount() < 2 || Math.random() > 0.28) return;
    const left = SLAY.DILEMMAS.filter((d) => !state.dilemmasDone.includes(d.id));
    if (!left.length) return;
    const d = left[Math.floor(Math.random() * left.length)];
    dilemmaLock = true;
    const modal = $("#modal");
    modal.classList.remove("hidden");
    modal.innerHTML = `<div class="modal-card">
      <div class="brand-kicker">Закулисье</div>
      <h2>${d.title}</h2>
      <p class="lead">${d.text}</p>
      <div class="actions">
        <button class="btn btn-magenta" data-dilemma="yes" data-id="${d.id}">${d.yes}</button>
        <button class="btn btn-ghost" data-dilemma="no" data-id="${d.id}">${d.no}</button>
      </div>
    </div>`;
  }

  function resolveDilemma(id, answer) {
    const d = SLAY.DILEMMAS.find((x) => x.id === id);
    const fx = answer === "yes" ? d.yesEffect : d.noEffect;
    state.hype += fx.hype;
    state.hate += fx.hate;
    state.karma += fx.karma;
    state.loyalty += fx.loyalty;
    state.dilemmasDone.push(id);
    unlock(answer === "yes" ? "dilemma" : "clean");
    pushFeed(answer === "yes" ? `Сделка закрыта: ${d.title}.` : `Ты отказался от схемы: ${d.title}.`);
    clampStats();
    save();
    $("#modal").classList.add("hidden");
    dilemmaLock = false;
    render();
  }

  function startDuelSilent() {
    const pool = [...SLAY.CATALOG].sort((a, b) => ((state.duelScore[b.id] || 0) - (state.duelScore[a.id] || 0)) || ((a.rank || 999) - (b.rank || 999))).slice(0, 40);
    const a = pool[Math.floor(Math.random() * pool.length)];
    let b = pool[Math.floor(Math.random() * pool.length)];
    while (b.id === a.id) b = pool[Math.floor(Math.random() * pool.length)];
    state.duel = { a: a.id, b: b.id, situation: SLAY.DUEL_SITUATIONS[Math.floor(Math.random() * SLAY.DUEL_SITUATIONS.length)] };
  }

  function awardDuelWinners() {
    const top = Object.entries(state.duelScore || {}).sort((a, b) => b[1] - a[1]).slice(0, 5);
    top.forEach(([id, wins], index) => {
      SLAY.NOMINATIONS.forEach((nom) => {
        if (nom.type !== "person") return;
        const row = state.rankings[nom.id]?.find((item) => item.id === id);
        if (row) row.votes += (5 - index) * 4000 + wins * 1500;
      });
    });
    if (top[0]) pushFeed(`Дуэльная серия закрыта. В номинации поднимается ${person(top[0][0])?.name || top[0][0]}.`, "important");
  }

  function pickDuel(winnerId) {
    if (!state.duel) return;
    if (!state.duelSeries) state.duelSeries = { step: 0, max: 20, done: false, log: [] };
    if (state.duelSeries.done || state.duelSeries.step >= 20) return toast("Серия уже закрыта. Можно начать новую.");
    const win = person(winnerId);
    state.duelWins += 1;
    state.duelStreak += 1;
    state.duelScore[winnerId] = (state.duelScore[winnerId] || 0) + 1;
    state.duelSeries.step += 1;
    state.duelSeries.log = [...(state.duelSeries.log || []), `${win?.name || winnerId}: ${state.duel.situation}`].slice(-20);
    state.hype += applyStyleBonus(state.profile.style === "skill" ? 420 : 280);
    if (state.duelWins >= 5) {
      unlock("duel5");
      unlock("undefeated");
    }
    pushFeed(`Вопрос ${state.duelSeries.step}/20: ${win.name} забирает ответ.`, "important");
    clampStats();
    if (state.duelSeries.step >= 20) {
      state.duelSeries.done = true;
      awardDuelWinners();
      confettiBurst(true);
      toast("20 вопросов закрыты. Победители дуэлей подняты в номинациях.", true);
    } else {
      confettiBurst(false);
      startDuelSilent();
    }
    save();
    render();
  }

  function startCeremony(skipShow = false) {
    if (votedCount() < NOM_COUNT) {
      unlock("sim-run");
      toast("Симуляция досчитала номинации, где голоса ещё не было.", true);
    }
    state.ceremonyIndex = 0;
    state.ceremonyDone = false;
    state.ceremonyResults = {};
    SLAY.NOMINATIONS.forEach((nom) => {
      state.ceremonyResults[nom.id] = sortedNominees(nom.id)[0].id;
    });
    save();
    $("#ceremony").classList.remove("hidden");
    if (skipShow) {
      state.ceremonyIndex = SLAY.NOMINATIONS.length;
      renderCeremony();
      return;
    }
    renderCeremony();
  }

  function renderCeremony() {
    const box = $("#ceremony");
    if (state.ceremonyIndex >= SLAY.NOMINATIONS.length) {
      unlock("ceremony");
      if (state.votes.king && state.votes.king === state.ceremonyResults.king) unlock("kingmaker");
      state.ceremonyDone = true;
      if (!state.fameSaved) {
        archiveHero();
        state.fameSaved = true;
      }
      save();
      box.innerHTML = certificateHtml();
      confettiBurst(true);
      playTone("fanfare");
      return;
    }
    const nom = SLAY.NOMINATIONS[state.ceremonyIndex];
    box.innerHTML = `<div>
      <div class="brand-kicker">Церемония SLAY KING · ${state.ceremonyIndex + 1} / ${NOM_COUNT}</div>
      <h2>${nom.title}</h2>
      <p class="lead">${nom.blurb}</p>
      <div class="envelope">ЗОЛОТОЙ КОНВЕРТ</div>
      <div class="actions" style="justify-content:center">
        <button class="btn btn-gold" id="openEnvelope">Вскрыть конверт</button>
        <button class="btn btn-ghost" id="skipShow">Сразу к итогам</button>
      </div>
    </div>`;
    $("#openEnvelope").onclick = openEnvelope;
    $("#skipShow").onclick = () => {
      state.ceremonyIndex = SLAY.NOMINATIONS.length;
      renderCeremony();
    };
  }

  function openEnvelope() {
    if (ceremonyBusy) return;
    ceremonyBusy = true;
    const nom = SLAY.NOMINATIONS[state.ceremonyIndex];
    const box = $("#ceremony");
    let n = 3;
    box.innerHTML = `<div><div class="brand-kicker">${nom.title}</div><div class="countdown" id="countNum">3</div><p class="lead">Барабанная дробь...</p></div>`;
    const tick = setInterval(() => {
      n -= 1;
      if (n > 0) {
        const el = $("#countNum");
        if (el) el.textContent = String(n);
        return;
      }
      clearInterval(tick);
      shake();
      confettiBurst(true);
      playTone("fanfare");
      const winnerId = state.ceremonyResults[nom.id];
      const view = nomineeView(nom, winnerId);
      const row = state.rankings[nom.id].find((x) => x.id === winnerId);
      const pct = ((row.votes / totalVotes(nom.id)) * 100).toFixed(1);
      const quote = SLAY.STAGE_QUOTES[nom.id] || view.people[0]?.quote || "Зал орёт. Статуэтка моя.";
      box.innerHTML = `<div>
        <div class="crown">👑</div>
        <div class="brand-kicker">${nom.title}</div>
        <div class="winner-photo-wrap">${view.photoHtml.replaceAll("rank-photo", "winner-photo")}</div>
        <h2>${view.title}</h2>
        <p class="lead">${pct}% голосов · ${view.sub}</p>
        <p>«${quote}»</p>
        <button class="btn btn-gold" id="nextNom">${state.ceremonyIndex === NOM_COUNT - 1 ? "К сертификату" : "Следующая номинация"}</button>
      </div>`;
      $("#nextNom").onclick = () => {
        state.ceremonyIndex += 1;
        ceremonyBusy = false;
        save();
        renderCeremony();
      };
    }, 380);
  }

  function playerPlace() {
    const me = currentPlayerPerson();
    const idx = sortedNominees("king").findIndex((n) => n.id === me.id);
    if (state.profile.kind === "custom") return "свой сезон";
    return idx >= 0 ? `${idx + 1} место в SLAY KING` : "вне топ-10 короля, но в игре";
  }

  function certificateHtml() {
    const rows = SLAY.NOMINATIONS.map((nom) => {
      const my = state.votes[nom.id] ? nomineeView(nom, state.votes[nom.id]).title : "без голоса";
      const win = nomineeView(nom, state.ceremonyResults[nom.id]).title;
      return `<button class="feed-item cert-nom" type="button" data-cert-nom="${nom.id}"><b>${nom.title}</b><br>Ты: ${my}<br>Победил: ${win}<br><span class="small muted">Нажми, чтобы открыть топ 20</span></button>`;
    }).join("");
    return `<div class="cert">
      <div class="brand-kicker">Итоговая карточка</div>
      <h2>Твой вердикт SLAY KING</h2>
      <p class="lead">${currentPlayerPerson().name} · ${state.profile.role === "judge" ? "главный судья" : "номинант"} · ${playerPlace()}. После оглашения нажми на номинацию и смотри её топ 20.</p>
      <div class="feed-list">${rows}</div>
      <div class="actions">
        <button class="btn btn-gold" id="copyCert">Скопировать итоги</button>
        <button class="btn btn-magenta" id="replay">Сыграть заново</button>
        <button class="btn btn-ghost" id="closeCert">На главную</button>
      </div>
    </div>`;
  }

  function ceremonyTopHtml(nomId) {
    const nom = nomById[nomId] || SLAY.NOMINATIONS[0];
    const rows = sortedNominees(nom.id).slice(0, 20).map((row, i) => {
      const view = nomineeView(nom, row.id);
      const pct = normalizedPercents(nom.id)[row.id] || "0.0";
      return `<div class="rank-row ${i === 0 ? "leader" : ""}">
        <div class="place">${i + 1}</div>
        ${view.photoHtml}
        <div class="rank-info"><b>${esc(view.title)}</b><span class="small muted">${esc(view.sub)} · ${pct}%</span><div class="progress"><i style="width:${pct}%"></i></div></div>
      </div>`;
    }).join("");
    return `<div class="cert">
      <button class="btn btn-ghost" id="backCert" type="button">← Ко всем итогам</button>
      <div class="brand-kicker" style="margin-top:12px">Топ 20 номинации</div>
      <h2>${esc(nom.title)}</h2>
      <p class="lead">${esc(nom.blurb)}</p>
      <div class="rank-list" style="margin-top:16px">${rows}</div>
    </div>`;
  }

  function copyCert() {
    const lines = ["SLAY KING: мой вердикт", `${currentPlayerPerson().name} · хайп ${state.hype}`];
    SLAY.NOMINATIONS.forEach((nom) => {
      const my = state.votes[nom.id] ? nomineeView(nom, state.votes[nom.id]).title : "без голоса";
      const win = nomineeView(nom, state.ceremonyResults[nom.id] || sortedNominees(nom.id)[0].id).title;
      lines.push(`${nom.title}: я за ${my} / победил ${win}`);
    });
    navigator.clipboard.writeText(lines.join("\n")).then(() => toast("Итоги скопированы")).catch(() => toast("Не вышло скопировать"));
  }

  function fameList() {
    try { return JSON.parse(localStorage.getItem(FAME_KEY) || "[]"); } catch { return []; }
  }

  function archiveHero() {
    if (!state.onboarded) return;
    const fame = fameList();
    fame.unshift({
      name: currentPlayerPerson().name,
      hype: state.hype,
      subs: state.profile.kind === "custom" ? state.career.subs : (currentPlayerPerson().subs || 0),
      trophies: state.ceremonyDone ? SLAY.NOMINATIONS.filter((nom) => state.votes[nom.id] && state.votes[nom.id] === state.ceremonyResults[nom.id]).length : 0,
      seed: state.seasonSeed,
      at: new Date().toLocaleString("ru-RU")
    });
    localStorage.setItem(FAME_KEY, JSON.stringify(fame.slice(0, 20)));
  }

  function resetGame(keepPhotos = true) {
    archiveHero();
    const photos = keepPhotos ? state.customPhotos : {};
    const npcs = state.npcs;
    const soundOn = state.soundOn;
    const prev = state.seasonSeed || localStorage.getItem(LAST_SEED_KEY);
    state = defaultState();
    state.customPhotos = photos;
    state.npcs = npcs;
    state.soundOn = soundOn;
    state.seasonSeed = SLAY.newSeasonSeed(prev);
    state.roundBloggers = [];
    state.liveSubs = {};
    state.career = { subs: 120000, actions: 0, energy: 100, done: {} };
    state.cooldowns = {};
    bootSeason(state);
    save();
    $("#ceremony").classList.add("hidden");
    render();
  }

  function compressFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const size = 420;
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext("2d");
          const scale = Math.max(size / img.width, size / img.height);
          const w = img.width * scale;
          const h = img.height * scale;
          ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
          resolve(canvas.toDataURL("image/jpeg", 0.86));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function bindPhotoInput(input, onDone) {
    input.addEventListener("change", async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        const data = await compressFile(file);
        onDone(data);
        unlock("photo");
        save();
        render();
        toast("Фото сохранено в браузере");
      } catch {
        toast("Не получилось прочитать файл");
      }
    });
  }

  function filteredPlayable() {
    const q = (state.search || "").trim().toLowerCase();
    return sortPeople(SLAY.PLAYABLE_IDS.map(person).filter((p) => {
      if (!p) return false;
      if (!q) return true;
      const hay = `${p.name} ${p.nick} ${squadMeta(p.squad).name} ${p.platform || ""} ${p.genre || ""} ${SEARCH_ALIASES[p.id] || ""}`.toLowerCase();
      return hay.includes(q);
    }), state.playSort || "pop");
  }

  function pageSlice(list, page, size = 24) {
    const start = (Math.max(1, page) - 1) * size;
    return list.slice(start, start + size);
  }

  function formatSubs(n) {
    const value = Number(n) || 0;
    if (value >= 1000000) return `${(value / 1000000).toFixed(value >= 10000000 ? 0 : 1)} млн`;
    if (value >= 1000) return `${Math.round(value / 1000)} тыс.`;
    return String(value);
  }

  function catalogRankOfCustom() {
    const subs = state.career?.subs || 120000;
    return SLAY.CATALOG.filter((p) => p.subs > subs).length + 1;
  }

  function renderOnboard() {
    const root = $("#onboard");
    const shell = $("#shell");
    if (state.onboarded) {
      root.classList.add("hidden");
      shell.classList.add("on");
      return;
    }
    root.classList.remove("hidden");
    shell.classList.remove("on");
    const step = Number(state.onboardStep) || 1;
    const playable = filteredPlayable();
    const playPages = Math.max(1, Math.ceil(playable.length / 24));
    if (state.playPage > playPages) state.playPage = playPages;
    const playShown = pageSlice(playable, state.playPage || 1);
    const chosen = state.profile.kind === "real" ? person(state.profile.personId) : null;
    root.innerHTML = `<div class="onboard-card">
      <img class="site-logo" src="avatars/logo.jpg" alt="SLAY KING">
      <div class="brand-kicker">SLAY KING представляет</div>
      <h1>SLAY KING<br>AWARDS & SIMULATOR</h1>
      <p class="lead">Премия сезона, закулисье и твой вердикт. Выбери звезду или создай себя и зайди в зал своим персонажем.</p>
      <div class="steps">
        <div class="step-pill ${step === 1 ? "on" : ""}">1. Кто ты</div>
        <div class="step-pill ${step === 2 ? "on" : ""}">2. Роль</div>
        <div class="step-pill ${step === 3 ? "on" : ""}">3. Стиль</div>
      </div>
      ${step === 1 ? `
        <div class="choice-grid">
          <button class="choice ${state.profile.kind === "real" ? "on" : ""}" data-kind="real"><strong>Играть за звезду</strong><span class="muted">Поиск по всему хайповому составу.</span></button>
          <button class="choice ${state.profile.kind === "custom" ? "on" : ""}" data-kind="custom"><strong>Создать своего</strong><span class="muted">Ник, пол, направления, подписчики и популярность.</span></button>
        </div>
        ${state.profile.kind === "custom" ? `
          <div class="form-row">
            <label>Никнейм<input id="nickInput" maxlength="24" value="${state.profile.nickname === "Бустер" ? "" : state.profile.nickname}" placeholder="Например, KingOfChat"></label>
            <label>Пол<select id="genderInput"><option value="m" ${state.profile.gender !== "f" ? "selected" : ""}>Мужской</option><option value="f" ${state.profile.gender === "f" ? "selected" : ""}>Женский</option></select></label>
            <label>Сквад<select id="squadInput">${Object.values(SLAY.SQUADS).map((s) => `<option value="${s.id}" ${state.profile.squad === s.id ? "selected" : ""}>${s.name}</option>`).join("")}</select></label>
            <label>Подписчики<input id="customSubs" type="number" min="1000" max="50000000" step="1000" value="${state.career.subs || 120000}"></label>
            <label>Текущая популярность<input id="customPop" type="range" min="1" max="100" value="${state.career.pop || 55}"><span class="small muted">${state.career.pop || 55} / 100</span></label>
          </div>
          <p class="small muted">Направления решают, в какие номинации ты попадёшь.</p>
          <div class="dir-grid">${DIRECTIONS.filter(([id]) => id !== "queen" || state.profile.gender === "f").map(([id, label]) => `<label><input type="checkbox" data-dir="${id}" ${(state.profile.dirs || []).includes(id) ? "checked" : ""}> ${label}</label>`).join("")}</div>
          <div class="actions"><label class="btn btn-ghost">Загрузить своё фото<input id="customPhoto" type="file" accept="image/*" hidden></label></div>
          ${state.profile.avatar ? `<img src="${state.profile.avatar}" alt="аватар" style="width:96px;height:96px;border-radius:18px;margin-top:12px;object-fit:cover">` : ""}
        ` : ""}
          <div class="search-row">
            <input id="starSearch" value="${esc(state.search || "")}" placeholder="Найти участника: Сатир, Лёха, Раговский...">
            <button class="btn btn-gold search-btn" id="starSearchBtn" type="button" aria-label="Поиск">🔍</button>
          </div>
          ${topFilters(state.playSort || "pop", "play-sort")}
          <p class="small muted">Состав сезона: ${SLAY.CATALOG.length} блогеров. Найдено: ${playable.length}. Сейчас открыт ${state.playSort === "subs" ? "топ по подписчикам" : state.playSort === "scale" ? "топ по масштабу аудитории" : "топ по популярности"}. Нажми на карточку, чтобы играть за эту звезду.</p>
          <div class="actions"><button class="btn btn-magenta" id="openRoundBlogger" type="button">+ Создать своего блогера (на этот раунд)</button></div>
          ${(state.roundBloggers || []).length ? `<p class="small muted">Свои на этот раунд: ${state.roundBloggers.map((b) => esc(b.name)).join(", ")}</p>` : ""}
          <div class="people-grid">${playShown.map((p) => `
            <button class="person-pick specular ${state.profile.kind === "real" && state.profile.personId === p.id ? "on" : ""} frame-${p.tier || "RISING"}" data-person="${p.id}">
              ${imgPerson(p)}
              <strong>${esc(p.name)}</strong>
              <span class="small muted">#${topRank(p, state.playSort || "pop")} · ${formatSubs(p.subs || 0)} · поп. ${SLAY.popularityOf(p)} · охват ${formatSubs(SLAY.audienceScaleOf(p))}</span>
              <span class="tier tier-${p.tier || "RISING"}">${p.tier || "RISING"}</span>
            </button>`).join("")}</div>
          <div class="pager">
            <button class="btn btn-ghost" id="playPrev" type="button">Назад</button>
            <span class="small muted">Стр. ${state.playPage || 1} / ${playPages}</span>
            <button class="btn btn-ghost" id="playNext" type="button">Показать ещё</button>
          </div>
      ` : ""}
      ${step === 2 ? `
        <div class="choice-grid">
          <button class="choice ${state.profile.role === "nominee" ? "on" : ""}" data-role="nominee"><strong>Номинант</strong><span class="muted">Голосуешь за других. За себя нельзя.</span></button>
          <button class="choice ${state.profile.role === "judge" ? "on" : ""}" data-role="judge"><strong>Главный судья / зритель</strong><span class="muted">Голоса, буст x2 и влияние на церемонию.</span></button>
        </div>
      ` : ""}
      ${step === 3 ? `<div class="choice-grid">${SLAY.STYLES.map((s) => `<button class="choice ${state.profile.style === s.id ? "on" : ""}" data-style="${s.id}"><strong>${s.name}</strong><span class="muted">${s.desc}</span></button>`).join("")}</div>` : ""}
      <div class="onboard-sticky">
        <div class="small muted">${chosen ? `Выбран: ${chosen.name}` : state.profile.kind === "custom" ? "Свой персонаж" : "Выбери звезду"}</div>
        <div class="actions">
          ${step > 1 ? `<button class="btn btn-ghost" id="prevStep">Назад</button>` : ""}
          <button class="btn btn-gold" id="nextStep" type="button">${step === 3 ? "Войти в зал" : "Продолжить"}</button>
        </div>
      </div>
    </div>`;

    $$("[data-kind]").forEach((btn) => btn.onclick = () => {
      state.profile.kind = btn.dataset.kind;
      if (state.profile.kind === "custom") {
        state.profile.personId = "custom";
        if (["NikNegrey", "Бустер"].includes(state.profile.nickname)) state.profile.nickname = "";
      } else if (state.profile.personId === "custom" || !state.profile.personId) {
        state.profile.personId = SLAY.CATALOG[0]?.id || "";
      }
      render();
    });
    $$("[data-person]").forEach((btn) => btn.onclick = () => {
      const p = person(btn.dataset.person);
      if (!p) return;
      state.profile.kind = "real";
      state.profile.personId = p.id;
      state.profile.nickname = p.name;
      state.profile.squad = p.squad;
      render();
    });
    $$("[data-role]").forEach((btn) => btn.onclick = () => { state.profile.role = btn.dataset.role; render(); });
    $$("[data-style]").forEach((btn) => btn.onclick = () => { state.profile.style = btn.dataset.style; render(); });
    const search = $("#starSearch");
    const applySearch = () => { state.search = search.value; render(); const again = $("#starSearch"); if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); } };
    if (search) {
      search.oninput = () => {
        state.search = search.value;
        const y = window.scrollY;
        render();
        const again = $("#starSearch");
        if (again) {
          again.focus();
          again.setSelectionRange(again.value.length, again.value.length);
        }
        window.scrollTo(0, y);
      };
      search.onkeydown = (e) => { if (e.key === "Enter") applySearch(); };
    }
    const searchBtn = $("#starSearchBtn");
    if (searchBtn) searchBtn.onclick = applySearch;
    const playPrev = $("#playPrev");
    if (playPrev) playPrev.onclick = () => { state.playPage = Math.max(1, (state.playPage || 1) - 1); render(); };
    const playNext = $("#playNext");
    if (playNext) playNext.onclick = () => { state.playPage = (state.playPage || 1) + 1; render(); };
    $$("[data-play-sort]").forEach((btn) => btn.onclick = () => {
      state.playSort = btn.dataset.playSort;
      state.playPage = 1;
      render();
    });
    const nick = $("#nickInput");
    if (nick) nick.oninput = () => { state.profile.nickname = nick.value; };
    const squad = $("#squadInput");
    if (squad) squad.onchange = () => { state.profile.squad = squad.value; };
    const photo = $("#customPhoto");
    if (photo) bindPhotoInput(photo, (data) => { state.profile.avatar = data; });
    const nikSubs = $("#nikSubs");
    if (nikSubs) nikSubs.oninput = () => { state.startSubs = Number(nikSubs.value) || 279000; };
    const customSubs = $("#customSubs");
    if (customSubs) customSubs.oninput = () => { state.career.subs = Math.max(1000, Number(customSubs.value) || 120000); state.startSubs = state.career.subs; };
    const genderInput = $("#genderInput");
    if (genderInput) genderInput.onchange = () => { state.profile.gender = genderInput.value; if (state.profile.gender !== "f") state.profile.dirs = (state.profile.dirs || []).filter((id) => id !== "queen"); render(); };
    const customPop = $("#customPop");
    if (customPop) customPop.oninput = () => { state.career.pop = Number(customPop.value) || 55; };
    $$("[data-dir]").forEach((box) => box.onchange = () => {
      const id = box.dataset.dir;
      const dirs = new Set(state.profile.dirs || []);
      if (box.checked) dirs.add(id); else dirs.delete(id);
      state.profile.dirs = [...dirs];
    });
    const prev = $("#prevStep");
    if (prev) prev.onclick = () => { state.onboardStep = step - 1; render(); };
    $("#nextStep").onclick = () => {
      if (step === 1 && state.profile.kind === "real" && !person(state.profile.personId)) {
        toast("Сначала выбери звезду");
        return;
      }
      if (step === 1 && state.profile.kind === "custom" && !(state.profile.nickname || "").trim()) {
        toast("Впиши ник, без него в зал не пустят");
        return;
      }
      if (step < 3) {
        state.onboardStep = step + 1;
        render();
        return;
      }
      if (state.profile.kind === "real") {
        const p = person(state.profile.personId);
        state.profile.nickname = p.name;
        state.profile.squad = p.squad;
        state.career.pop = clampPop(SLAY.popularityOf(p));
        state.career.popReady = true;
      } else {
        state.career.subs = Math.max(1000, Number(state.career.subs) || 120000);
        state.career.pop = Math.max(1, Math.min(100, Number(state.career.pop) || 55));
        state.profile.gender = state.profile.gender === "f" ? "f" : "m";
      }
      state.onboarded = true;
      state.view = "home";
      ensureCustomSeasonEntries();
      ensurePlayerInNominations();
      refreshNominationRosters();
      pushFeed(`${state.profile.nickname} вошёл в зал как ${state.profile.role === "judge" ? "главный судья" : "номинант"}.`);
      save();
      render();
    };
  }

  function playerSubs() {
    if (state.profile.kind === "custom") return state.career.subs || 0;
    return currentPlayerPerson().subs || 0;
  }

  function playerRank() {
    if (state.profile.kind === "custom") return catalogRankOfCustom();
    return currentPlayerPerson().rank || "—";
  }

  function formatDelta(n) {
    const value = Number(n) || 0;
    const sign = value > 0 ? "+" : "";
    return `${sign}${formatSubs(Math.abs(value)).replace(/^/, value < 0 ? "-" : "")}`.replace("--", "-");
  }

  function hudHtml() {
    const p = currentPlayerPerson();
    const delta = Number(state.subsDelta) || 0;
    return `<div class="hud-user">
        <img class="hud-logo" src="avatars/logo.jpg" alt="SLAY KING">
        <img src="${playerPhoto()}" alt="${p.name}" data-fallback="${fallbackOfPerson(p)}" onerror="this.onerror=null;this.src=this.dataset.fallback">
        <div><b>${p.name}</b><span class="small muted">${state.profile.role === "judge" ? "Главный судья" : "Номинант"} · ${squadMeta(state.profile.squad).name}</span>
        <div class="live-pill"><i></i><b>LIVE</b><span id="liveCount">Обновление через ${state.liveLeft || 10}с</span></div></div>
      </div>
      <div class="stats">
        <div class="stat"><span>Подписчики</span><b>${Number(playerSubs()).toLocaleString("ru-RU")}</b><span class="delta ${delta < 0 ? "trend-down" : "trend-up"}">${delta > 0 ? "+" : ""}${Number(delta).toLocaleString("ru-RU")}</span></div>
        <div class="stat"><span>Место</span><b>#${playerRank()} / ${SLAY.CATALOG.length}</b></div>
        <div class="stat"><span>Популярность</span><b>${playerPop()} / 100</b></div>
        <div class="stat"><span>Хайп</span><b>${state.hype}</b></div>
        <div class="stat"><span>Энергия</span><b>${Math.round(state.career.energy ?? 100)}%</b><div class="bar"><i style="width:${state.career.energy ?? 100}%"></i></div></div>
        <div class="stat"><span>Голоса</span><b>${votedCount()} / ${NOM_COUNT}</b><div class="bar"><i style="width:${(votedCount() / NOM_COUNT) * 100}%"></i></div></div>
      </div>
      <div class="actions" style="margin:0">
        <button class="btn btn-ghost" id="soundToggle">${state.soundOn ? "Звук вкл" : "Звук выкл"}</button>
        <button class="btn btn-gold" id="hudCeremony">ЗАПУСТИТЬ СИМУЛЯЦИЮ / ЦЕРЕМОНИЮ</button>
      </div>`;
  }

  function navHtml() {
    return [
      ["home", "Сцена"], ["noms", "Номинации"], ["catalog", "Каталог 500"], ["career", "Карьера"],
      ["squads", "Биржа сквадов"], ["battle", "Баттл"], ["studio", "Студия"], ["duel", "Дуэли"],
      ["feed", "Лента"], ["fame", "Зал славы"], ["profile", "Профиль"], ["achs", "Ачивки"]
    ].map(([id, label]) => `<button class="nav-btn ${state.view === id ? "on" : ""}" data-view="${id}">${label}</button>`).join("");
  }

  function homeView() {
    const leaders = SLAY.NOMINATIONS.slice(0, 4).map((nom) => {
      const top = sortedNominees(nom.id)[0];
      const view = nomineeView(nom, top.id);
      return `<article class="nom-card specular" data-open-nom="${nom.id}"><div class="leader-photo">${view.photoHtml.replace("rank-photo", "leader-img")}</div><h3>${nom.title}</h3><div class="nom-meta"><span>${view.title}</span><span>лидер</span></div></article>`;
    }).join("");
    return `<section class="glass hero">
        <span class="live">В ЭФИРЕ</span>
        <h2>Сезон открыт. Конверты ещё тёплые.</h2>
        <p class="lead">Сид сезона: ${esc(state.seasonSeed)}. Рейтинг живой: каждые 10 секунд меняются проценты и очки. Каталог — 500 авторов СНГ. В номинациях решает текущая популярность, не только подписчики.</p>
        <div class="actions">
          <button class="btn btn-gold" data-view="noms">К номинациям</button>
          <button class="btn btn-cyan" data-view="catalog">Каталог 500</button>
          <button class="btn btn-ghost" data-view="career">Карьера</button>
          <button class="btn btn-magenta" id="homeCeremony">ЗАПУСТИТЬ СИМУЛЯЦИЮ / ЦЕРЕМОНИЮ</button>
        </div>
      </section>
      <section class="glass panel"><h3>Сейчас в топе</h3><div class="nom-grid" style="margin-top:12px">${leaders}</div></section>`;
  }

  function nomsView() {
    const filters = [["all","Все"],["main","Главные"],["meme","Мемы и треш"],["squad","Сквады"],["show","Шоу и треки"],["todo","Непроголосованные"]];
    const list = SLAY.NOMINATIONS.filter((n) => {
      if (state.nomFilter === "all") return true;
      if (state.nomFilter === "todo") return !state.votes[n.id];
      return n.group === state.nomFilter;
    });
    return `<section class="glass panel">
      <h2>${NOM_COUNT} номинаций сезона</h2>
      <div class="live-pill" style="margin:8px 0"><i></i><b>LIVE</b><span>Обновление через ${state.liveLeft || 10}с</span></div>
      <div class="search-row">
        <input id="nomSearch" value="${esc(state.nomSearch || "")}" placeholder="Поиск номинации или участника">
        <button class="btn btn-gold search-btn" id="nomSearchBtn" type="button" aria-label="Поиск">🔍</button>
      </div>
      <div class="filters">${filters.map(([id, label]) => `<button class="chip ${state.nomFilter === id ? "on" : ""}" data-filter="${id}">${label}</button>`).join("")}</div>
      <div class="nom-grid">${list.filter((n) => {
        const q = (state.nomSearch || "").trim().toLowerCase();
        if (!q) return true;
        const names = (state.rankings[n.id] || []).map((row) => nomineeView(n, row.id).title).join(" ");
        return `${n.title} ${n.blurb} ${names}`.toLowerCase().includes(q);
      }).map((n) => `
        <article class="nom-card specular" data-open-nom="${n.id}">
          <div class="nom-meta"><span>${n.group}</span><span>${state.votes[n.id] ? "голос есть" : "ждёт голос"}</span></div>
          <h3>${n.title}</h3>
          <p class="small muted">${n.blurb}</p>
        </article>`).join("")}</div>
    </section>`;
  }

  function nomDetailView() {
    const nom = nomById[state.currentNom] || SLAY.NOMINATIONS[0];
    const rows = sortedNominees(nom.id).map((row, i) => {
      const view = nomineeView(nom, row.id);
      const pct = normalizedPercents(nom.id)[row.id];
      const prev = state.prevRanks[nom.id] || [];
      const prevPlace = prev.indexOf(row.id);
      let trend = `<span class="trend-flat">●</span>`;
      if (prevPlace > i) trend = `<span class="trend-up">▲</span>`;
      if (prevPlace >= 0 && prevPlace < i) trend = `<span class="trend-down">▼</span>`;
      const voted = state.votes[nom.id] === row.id;
      const self = isSelfEntry(nom, row.id);
      return `<div class="rank-row ${i === 0 ? "leader" : ""} ${voted ? "voted" : ""}">
        <div class="place">${i + 1}</div>
        ${view.photoHtml}
        <div class="rank-info"><b>${view.title} ${trend}</b><span class="small muted">${view.sub} · ${pct}%</span><div class="progress"><i style="width:${pct}%"></i></div></div>
        <div class="vote-box">
          ${self ? `<button class="btn btn-ghost" disabled>Это ты</button>` : `<button class="btn ${voted ? "btn-cyan" : "btn-gold"}" data-vote="${row.id}">${voted ? "Твой голос" : "Голос"}</button>`}
          ${state.profile.role === "judge" && !self ? `<button class="btn btn-magenta" data-boost="${row.id}">Буст x2</button>` : ""}
          ${!self ? `<button class="btn btn-ghost" data-pr="${row.id}" ${(state.campaignUsed || {})[`pr:${state.currentNom}:${row.id}`] ? "disabled" : ""}>${(state.campaignUsed || {})[`pr:${state.currentNom}:${row.id}`] ? "Пиар использован" : "Пиар · −12% энергии"}</button><button class="btn btn-ghost" data-leak="${row.id}" ${(state.campaignUsed || {})[`leak:${state.currentNom}:${row.id}`] ? "disabled" : ""}>${(state.campaignUsed || {})[`leak:${state.currentNom}:${row.id}`] ? "Слив использован" : "Слив · −10% энергии"}</button>` : ""}
        </div>
      </div>`;
    }).join("");
    return `<section class="glass panel">
      <button class="btn btn-ghost" data-view="noms">← Ко всем номинациям</button>
      <h2 style="margin-top:12px">${nom.title}</h2>
      <p class="lead">${nom.blurb}${state.profile.role === "nominee" ? " Если ты в списке, голосуй за другого." : ""}</p>
      <div class="rank-list" style="margin-top:16px">${rows}</div>
    </section>`;
  }

  function topByScore(map) {
    return Object.entries(map || {}).sort((a, b) => b[1] - a[1]).slice(0, 5);
  }

  function podiumHtml(title, map) {
    const rows = topByScore(map);
    if (!rows.length) return "";
    const medals = ["🥇", "🥈", "🥉", "4", "5"];
    return `<section class="glass panel" style="margin-top:14px"><h3>${title}</h3><div class="podium">${rows.map(([id, wins], i) => {
      const p = person(id);
      return `<article class="glass">${medals[i]}<div>${p ? imgPerson(p) : ""}</div><b>${esc(p?.name || id)}</b><div class="small muted">${wins} побед · +${120 * wins} хайпа</div></article>`;
    }).join("")}</div></section>`;
  }

  function duelView() {
    if (!state.duel) startDuelSilent();
    const a = person(state.duel.a);
    const b = person(state.duel.b);
    const series = state.duelSeries || { step: 0, max: 20, done: false, log: [] };
    if (series.done) {
      return `<section class="glass panel">
        <h2>Дуэли закрыты</h2>
        <p class="lead">Сыграно 20 вопросов. Победители получили буст в номинациях.</p>
        <button class="btn btn-gold" id="duelReset">Новая серия</button>
      </section>${podiumHtml("ТОП-5 дуэлей", state.duelScore)}`;
    }
    return `<section class="glass panel">
      <h2>Дуэль / вопрос ${series.step + 1} из 20</h2>
      <p class="lead">${state.duel.situation}</p>
      <p class="small muted">Побед: ${state.duelWins} · серия: ${state.duelStreak}. Максимум 20 вопросов, потом награждение в номинациях.</p>
      <div class="duel-wrap" style="margin-top:16px">
        <button class="glass duel-card" data-duel="${a.id}">${imgPerson(a, "duel-photo")}<h3>${a.name}</h3><p class="small muted">${squadMeta(a.squad).name}</p></button>
        <div class="vs">VS</div>
        <button class="glass duel-card" data-duel="${b.id}">${imgPerson(b, "duel-photo")}<h3>${b.name}</h3><p class="small muted">${squadMeta(b.squad).name}</p></button>
      </div>
      <div class="actions"><button class="btn btn-ghost" id="duelFinish">Завершить серию и наградить</button></div>
    </section>${series.step >= 5 ? podiumHtml("ТОП-5 дуэлей", state.duelScore) : ""}`;
  }

  function feedKind(item) {
    const text = `${item.kind || ""} ${item.text || ""}`.toLowerCase();
    if (item.kind && item.kind !== "all") return item.kind;
    if (/драм|биф|дисс|слив|скандал/.test(text)) return "drama";
    if (/рост|паден|подпис|обвал|скач/.test(text)) return "move";
    if (/топ|наград|побед|церемони|корол/.test(text)) return "important";
    return "all";
  }

  function feedCard(f, i) {
    const open = state.feedOpen === (f.id || String(i));
    return `<div class="feed-item ${open ? "open" : ""}" data-feed="${f.id || i}">
      <time>${f.t}</time>${esc(f.text)}
      <div class="actions" style="margin-top:8px">
        <button class="btn btn-ghost" data-react="like" data-feed-id="${f.id || i}">${f.likedByMe ? "Лайк стоит" : "Лайк"} ${f.likes || 0}</button>
        <button class="btn btn-ghost" data-react="dislike" data-feed-id="${f.id || i}">${f.dislikedByMe ? "Дизлайк стоит" : "Дизлайк"} ${f.dislikes || 0}</button>
        <button class="btn btn-cyan" data-react="comment" data-feed-id="${f.id || i}">Комментарий</button>
        <button class="btn btn-magenta" data-react="diss" data-feed-id="${f.id || i}">${f.dissReplied ? "Дисс закрыт" : "Ответить на дисс"}</button>
      </div>
      ${open ? (f.comments || []).map((c) => `<div class="small muted">${esc(c)}</div>`).join("") : `<div class="small muted">Нажми, чтобы раскрыть комментарии</div>`}
    </div>`;
  }

  function filteredFeed() {
    const filter = state.feedFilter || "all";
    return state.feed.filter((item) => filter === "all" || feedKind(item) === filter);
  }

  function feedView() {
    const filters = [["all","Все"],["important","Важные"],["drama","Драмы"],["move","Рост/Падение"]];
    return `<section class="glass panel"><h2>Лента времени</h2>
      <div class="filters">${filters.map(([id, label]) => `<button class="chip ${state.feedFilter === id ? "on" : ""}" data-feed-filter="${id}">${label}</button>`).join("")}</div>
      <div class="feed-list">${filteredFeed().map(feedCard).join("")}</div></section>`;
  }

  function studioView() {
    return `<section class="glass panel">
      <h2>Студия и соцсети</h2>
      <p class="lead">Пока конверты тёплые, качай каналы. Задания тратят энергию, дают хайп и поднимают популярность на 1.</p>
      <div class="stats" style="margin:12px 0">
        <div class="stat"><span>YouTube</span><b>${state.social.yt}</b></div>
        <div class="stat"><span>TikTok</span><b>${state.social.tt}</b></div>
        <div class="stat"><span>Telegram</span><b>${state.social.tg}</b></div>
        <div class="stat"><span>Энергия</span><b>${Math.round(state.career.energy ?? state.social.energy)}%</b><div class="bar"><i style="width:${state.career.energy ?? state.social.energy}%"></i></div></div>
      </div>
      <div class="actions"><button class="btn btn-ghost" id="restBtn">Передохнуть +25 энергии</button></div>
      <div class="nom-grid" style="margin-top:14px">${SLAY.TASKS.map((t) => `
        <article class="glass nom-card">
          <h3>${t.name}</h3>
          <p class="small muted">${t.desc} · энергия ${t.energy}</p>
          <button class="btn btn-gold" data-task="${t.id}">Сделать</button>
        </article>`).join("")}</div>
      <div class="feed-list" style="margin-top:14px">${(state.studioLog || []).map((x) => `<div class="feed-item">${x}</div>`).join("")}</div>
    </section>`;
  }

  function doTask(id) {
    const t = SLAY.TASKS.find((x) => x.id === id);
    if (!t) return;
    if ((state.career.energy ?? 100) < t.energy) return toast("Мало энергии. Передохни.");
    setEnergy((state.career.energy ?? 100) - t.energy);
    state.social.yt += t.yt;
    state.social.tt += t.tt;
    state.social.tg += t.tg;
    state.hype += applyStyleBonus(t.hype);
    if (t.hate) state.hate += t.hate;
    state.social.tasks += 1;
    shiftPlayerPop(1);
    state.studioLog.unshift(`${t.name}: +${t.hype} хайпа, каналы подросли, популярность +1.`);
    state.studioLog = state.studioLog.slice(0, 8);
    pushFeed(`${currentPlayerPerson().name} закрыл задание «${t.name}».`);
    if (state.social.tasks >= 5) unlock("social");
    clampStats();
    save();
    render();
  }

  function catalogFiltered() {
    const q = (state.catalogSearch || "").trim().toLowerCase();
    let list = allPeople().filter((p) => {
      if (state.catalogSquad !== "all" && p.squad !== state.catalogSquad) return false;
      if (state.catalogPlatform !== "all" && (p.platform || "") !== state.catalogPlatform) return false;
      if (!q) return true;
      return `${p.name} ${p.nick} ${squadMeta(p.squad).name} ${p.platform || ""} ${p.genre || ""} ${SEARCH_ALIASES[p.id] || ""}`.toLowerCase().includes(q);
    });
    if (state.catalogSort === "random") {
      const rand = SLAY.mulberry32(SLAY.hashSeed(`${state.seasonSeed}-catalog`));
      return [...list].sort(() => rand() - 0.5);
    }
    return sortPeople(list, state.catalogSort || "pop");
  }

  function catalogView() {
    const list = catalogFiltered();
    const pages = Math.max(1, Math.ceil(list.length / 24));
    if (state.catalogPage > pages) state.catalogPage = pages;
    const shown = pageSlice(list, state.catalogPage || 1);
    return `<section class="glass panel">
      <h2>Каталог 500 · СНГ</h2>
      <p class="lead">Три разных топа: подписчики, текущая популярность и масштаб аудитории. Ищи по нику, имени, скваду и платформе.</p>
      ${topFilters(state.catalogSort === "random" ? "" : (state.catalogSort || "pop"), "catalog-sort")}
      <div class="search-row">
        <input id="catalogSearch" value="${esc(state.catalogSearch || "")}" placeholder="Найти любого: Сатир, Лёха, Бузова...">
        <button class="btn btn-gold search-btn" id="catalogSearchBtn" type="button" aria-label="Поиск">🔍</button>
      </div>
      <div class="filters-row">
        <label>Сквад<select id="catalogSquad"><option value="all">Все сквады</option>${Object.values(SLAY.SQUADS).map((s) => `<option value="${s.id}" ${state.catalogSquad === s.id ? "selected" : ""}>${s.name}</option>`).join("")}</select></label>
        <label>Платформа<select id="catalogPlatform"><option value="all">Все платформы</option>${["Twitch","YouTube","TikTok","Kick"].map((p) => `<option ${state.catalogPlatform === p ? "selected" : ""}>${p}</option>`).join("")}</select></label>
        <label>Сортировка<select id="catalogSort">
          <option value="subs" ${state.catalogSort === "subs" ? "selected" : ""}>По подписчикам</option>
          <option value="pop" ${state.catalogSort === "pop" ? "selected" : ""}>По популярности</option>
          <option value="scale" ${state.catalogSort === "scale" ? "selected" : ""}>По масштабу аудитории</option>
          <option value="random" ${state.catalogSort === "random" ? "selected" : ""}>Случайный порядок</option>
        </select></label>
        <label>Админ<button class="btn ${state.admin ? "btn-lime" : "btn-ghost"}" id="toggleAdmin">${state.admin ? "Админ включён" : "Включить админ-режим"}</button></label>
      </div>
      <p class="small muted">Найдено: ${list.length}</p>
      <div class="catalog-grid" style="margin-top:14px">${shown.map((p) => `
        <article class="glass catalog-card specular frame-${p.tier || "RISING"}">
          ${imgPerson(p)}
          <strong>${esc(p.name)}</strong>
          <div class="small muted">#${topRank(p, state.catalogSort === "random" ? "subs" : (state.catalogSort || "pop"))} · ${formatSubs(p.subs || 0)} подп. · поп. ${SLAY.popularityOf(p)} · охват ${formatSubs(SLAY.audienceScaleOf(p))}</div>
          <div class="small muted">${esc(squadMeta(p.squad).name)}${p.npc ? " · фон" : ""} · ${esc(p.genre || "")}</div>
          <span class="tier tier-${p.tier || "RISING"}">${p.tier || "NPC"}</span>
          <label class="btn btn-ghost" style="margin-top:8px;display:inline-block">Своё фото<input type="file" accept="image/*" hidden data-replace="${p.id}"></label>
          <button class="btn btn-cyan" data-edit="${p.id}" style="margin-top:8px">Редактировать</button>
        </article>`).join("")}</div>
      <div class="pager">
        <button class="btn btn-ghost" id="catalogPrev">Назад</button>
        <span class="small muted">Стр. ${state.catalogPage || 1} / ${pages}</span>
        <button class="btn btn-cyan" id="catalogNext">Показать ещё</button>
      </div>
    </section>`;
  }

  function careerActions() {
    return [
      ["stream", "24-часовой стрим", 25, 28000, 260],
      ["feat", "Громкий фит с топом", 15, 24000, 320],
      ["clip", "Снять клип", 20, 18000, 220],
      ["podcast", "Участие в подкасте", 10, 12000, 160],
      ["street", "Запустить челлендж на улице", 15, 16000, 210],
      ["merch", "Открыть мерч", 10, 14000, 180],
      ["haters", "Ответить хейтерам в Telegram", 5, 7000, 90],
      ["showmatch", "Организовать шоу-матч", 20, 22000, 280],
      ["interview", "Пойти на интервью", 10, 11000, 150],
      ["charity", "Устроить благотворительный сбор", 10, 15000, 200],
      ["song", "Выпустить песню", 18, 17000, 260]
    ];
  }

  function cooldownButtons() {
    const items = [
      ["promo", "Пропиарить себя"],
      ["trend", "Запустить тренд"],
      ["inside", "Слить инсайд"],
      ["ads", "Купить рекламу"]
    ];
    return items.map(([id, label]) => {
      const used = state.cooldowns[id];
      const cost = { promo: 10, trend: 12, inside: 8, ads: 15 }[id] || 10;
      return `<button class="btn ${used ? "btn-ghost" : "btn-cyan"}" data-cool="${id}" ${used ? "disabled" : ""}>${used ? `${label} · Использовано` : `${label} · −${cost}% энергии`}</button>`;
    }).join("");
  }

  function careerView() {
    const rank = playerRank();
    const subs = playerSubs();
    const energy = state.career.energy ?? 100;
    return `<section class="glass panel">
      <h2>Карьера: Road to #1</h2>
      <p class="lead">Здесь можно зарабатывать популярность. Энергия тратится на каждый ход, действия доступны один раз за сезон. Удачный ход поднимает популярность на 1–2 пункта, провал снимает 1. Выпусти песню — и свой трек попадёт в номинацию «Трек года».</p>
      <div class="stats">
        <div class="stat"><span>Место</span><b>#${rank} / ${SLAY.CATALOG.length}</b></div>
        <div class="stat"><span>Подписчики</span><b>${Number(subs).toLocaleString("ru-RU")}</b></div>
        <div class="stat"><span>Популярность</span><b>${playerPop()} / 100</b></div>
        <div class="stat"><span>Энергия</span><b>${energy}%</b></div>
        <div class="stat"><span>Хайп</span><b>${state.hype}</b></div>
      </div>
      <div class="energy-bar"><i style="width:${energy}%"></i></div>
      <div class="actions">${cooldownButtons()}</div>
      <div class="nom-grid" style="margin-top:14px">${careerActions().map(([id, name, cost, gain, hype]) => {
        const done = state.career.done?.[id];
        return `<article class="glass nom-card specular">
          <h3>${name}</h3>
          <p class="small muted">−${cost}% энергии · шанс на ${formatSubs(gain)} и +${hype >= 250 ? 2 : 1} популярности, либо небольшой слив</p>
          ${done ? `<span class="done-badge">ВЫПОЛНЕНО</span>` : `<button class="btn btn-gold" data-career="${id}">Сделать</button>`}
        </article>`;
      }).join("")}</div>
    </section>`;
  }

  function squadMarketView() {
    const rows = Object.values(SLAY.SQUADS).map((squad) => {
      const members = SLAY.CATALOG.filter((p) => p.squad === squad.id);
      const avg = members.length ? members.reduce((sum, p) => sum + p.rank, 0) / members.length : 999;
      const subs = members.reduce((sum, p) => sum + (p.subs || 0), 0);
      return { squad, members: members.length, avg, subs };
    }).filter((row) => row.members).sort((a, b) => a.avg - b.avg);
    return `<section class="glass panel">
      <h2>Биржа сквадов</h2>
      <p class="lead">Рейтинг считается по среднему месту участников из каталога 500.</p>
      <div class="rank-list">${rows.map((row, i) => `
        <div class="rank-row ${i === 0 ? "leader" : ""}">
          <div class="place">${i + 1}</div>
          <div></div>
          <div class="rank-info"><b>${row.squad.name}</b><span class="small muted">${row.members} чел. · среднее место ${row.avg.toFixed(1)} · ${formatSubs(row.subs)}</span></div>
        </div>`).join("")}</div>
    </section>`;
  }

  function ensureBracket() {
    if (state.bracket?.seed === state.seasonSeed && state.bracket.matches && (state.bracket.champion || state.bracket.size === 32)) return;
    const rand = SLAY.mulberry32(SLAY.hashSeed(`${state.seasonSeed}-battle32`));
    const ranked = [...SLAY.CATALOG].sort((a, b) => ((state.battleWins[b.id] || 0) - (state.battleWins[a.id] || 0)) || ((a.rank || 999) - (b.rank || 999)));
    const pool = ranked.slice(0, 32).sort(() => rand() - 0.5);
    const matches = [];
    for (let i = 0; i < 32; i += 2) matches.push({ a: pool[i].id, b: pool[i + 1].id, winner: "" });
    state.bracket = { seed: state.seasonSeed, size: 32, round: "1/16", matches, champion: "" };
  }

  function battleView() {
    ensureBracket();
    const b = state.bracket;
    if (b.champion) {
      const champ = person(b.champion);
      return `<section class="glass panel"><h2>Баттл закрыт</h2><p class="lead">Победитель сетки: ${esc(champ?.name || b.champion)}</p><button class="btn btn-gold" id="battleReset">Новая сетка</button></section>${podiumHtml("ТОП-5 баттлов", state.battleWins)}`;
    }
    return `<section class="glass panel">
      <h2>Баттл · ${b.round}</h2>
      <p class="lead">32 участника СНГ. Выбери, кто проходит дальше.</p>
      <div class="bracket">${b.matches.map((m, i) => {
        const a = person(m.a);
        const c = person(m.b);
        return `<div class="match">
          <button class="btn ${m.winner === m.a ? "btn-gold" : "btn-ghost"}" data-battle="${i}" data-win="${m.a}">${esc(a?.name || m.a)}</button>
          <span class="vs">VS</span>
          <button class="btn ${m.winner === m.b ? "btn-gold" : "btn-ghost"}" data-battle="${i}" data-win="${m.b}">${esc(c?.name || m.b)}</button>
        </div>`;
      }).join("")}</div>
    </section>`;
  }

  function fameView() {
    const fame = fameList();
    return `<section class="glass panel">
      <h2>Зал славы</h2>
      <p class="lead">Здесь остаются прошлые герои после нового персонажа или новой церемонии.</p>
      <div class="feed-list">${fame.length ? fame.map((row) => `<div class="feed-item"><b>${esc(row.name)}</b><br>Хайп ${row.hype} · ${formatSubs(row.subs)} · совпавших статуэток ${row.trophies}<br><span class="small muted">${esc(row.at)} · сид ${esc(row.seed)}</span></div>`).join("") : `<div class="feed-item">Пока пусто. Заверши сезон или создай нового героя.</div>`}</div>
    </section>`;
  }

  function profileView() {
    const p = currentPlayerPerson();
    return `<section class="glass panel">
      <h2>Профиль</h2>
      <div class="hud-user" style="margin:12px 0">
        <img src="${playerPhoto()}" alt="${p.name}" data-fallback="${fallbackOfPerson(p)}" onerror="this.onerror=null;this.src=this.dataset.fallback" style="width:84px;height:84px;border-radius:20px;object-fit:cover">
        <div><b>${p.name}</b><div class="muted">${p.vibe || ""}</div></div>
      </div>
      <div class="actions">
        <label class="btn btn-gold">Загрузить своё фото<input id="profilePhoto" type="file" accept="image/*" hidden></label>
        <button class="btn btn-ghost" id="resetSoft">Новый персонаж</button>
        <button class="btn btn-cyan" id="copySeason">Скопировать карточку сезона</button>
      </div>
      ${state.profile.kind === "custom" ? `<div class="form-row" style="margin-top:14px">
        <label>Никнейм<input id="editSelfName" maxlength="24" value="${esc(state.profile.nickname)}"></label>
        <label>Пол<select id="editSelfGender"><option value="m" ${state.profile.gender !== "f" ? "selected" : ""}>Мужской</option><option value="f" ${state.profile.gender === "f" ? "selected" : ""}>Женский</option></select></label>
        <label>Сквад<select id="editSelfSquad">${Object.values(SLAY.SQUADS).map((s) => `<option value="${s.id}" ${state.profile.squad === s.id ? "selected" : ""}>${s.name}</option>`).join("")}</select></label>
        <label>Подписчики<input id="editSelfSubs" type="number" min="1000" value="${state.career.subs || 0}"></label>
        <label>Популярность<input id="editSelfPop" type="number" min="1" max="100" value="${state.career.pop || 55}"></label>
        <label>Хайп<input id="editSelfHype" type="number" min="0" value="${state.hype || 0}"></label>
      </div>
      <div class="dir-grid">${DIRECTIONS.filter(([id]) => id !== "queen" || state.profile.gender === "f").map(([id, label]) => `<label><input type="checkbox" data-self-dir="${id}" ${(state.profile.dirs || []).includes(id) ? "checked" : ""}> ${label}</label>`).join("")}</div>
      <div class="actions"><button class="btn btn-gold" id="saveSelf">Сохранить персонажа</button></div>` : `<p class="small muted">Популярность сейчас: ${playerPop()} / 100. Подписчики: ${Number(playerSubs()).toLocaleString("ru-RU")}.</p>`}
      <h3 style="margin-top:18px">Фоновые персонажи</h3>
      <p class="small muted">Их нельзя выбрать как себя, но они живут в каталоге и ленте.</p>
      <div class="form-row">
        <label>Имя<input id="npcName" maxlength="24" placeholder="Ник нового героя"></label>
        <label>Сквад<select id="npcSquad">${Object.values(SLAY.SQUADS).map((s) => `<option value="${s.id}">${s.name}</option>`).join("")}</select></label>
      </div>
      <div class="actions">
        <label class="btn btn-ghost">Фото персонажа<input id="npcPhoto" type="file" accept="image/*" hidden></label>
        <button class="btn btn-cyan" id="addNpc">Добавить персонажа</button>
      </div>
      <div class="people-grid" style="margin-top:12px">${(state.npcs || []).map((n) => `<div class="person-pick">${imgPerson(n)}<strong>${n.name}</strong><span class="small muted">${squadMeta(n.squad).name}</span></div>`).join("")}</div>
    </section>`;
  }

  function achView() {
    return `<section class="glass panel"><h2>Ачивки</h2><div class="ach-grid" style="margin-top:12px">${SLAY.ACHIEVEMENTS.map((a) => `
      <article class="glass ach-card" style="padding:14px; opacity:${state.achievements.includes(a.id) ? 1 : 0.45}"><b>${a.name}</b><p class="small muted">${a.desc}</p></article>`).join("")}</div></section>`;
  }

  function mainHtml() {
    if (state.view === "noms") return nomsView();
    if (state.view === "nom") return nomDetailView();
    if (state.view === "duel") return duelView();
    if (state.view === "feed") return feedView();
    if (state.view === "catalog") return catalogView();
    if (state.view === "profile") return profileView();
    if (state.view === "achs") return achView();
    if (state.view === "studio") return studioView();
    if (state.view === "career") return careerView();
    if (state.view === "squads") return squadMarketView();
    if (state.view === "battle") return battleView();
    if (state.view === "fame") return fameView();
    return homeView();
  }

  let pendingNpcPhoto = "";

  function renderShell() {
    $("#hud").innerHTML = hudHtml();
    $("#sideNav").innerHTML = navHtml();
    $("#main").innerHTML = mainHtml();
    $("#feedList").innerHTML = state.feed.slice(0, 12).map(feedCard).join("");
    $("#mobileNav").innerHTML = [["home","Сцена"],["noms","Топ"],["catalog","500"],["career","Карьера"],["studio","Студия"],["battle","Баттл"],["feed","Лента"],["profile","Я"]]
      .map(([id, label]) => `<button type="button" class="${state.view === id || (id === "noms" && state.view === "nom") ? "on" : ""}" data-view="${id}">${label}</button>`).join("");

    $$("[data-filter]").forEach((btn) => btn.onclick = () => { state.nomFilter = btn.dataset.filter; render(); });
    $$("[data-open-nom]").forEach((btn) => btn.onclick = () => { state.currentNom = btn.dataset.openNom; state.view = "nom"; save(); render(); });
    $$("[data-vote]").forEach((btn) => btn.onclick = () => castVote(state.currentNom, btn.dataset.vote, false));
    $$("[data-boost]").forEach((btn) => btn.onclick = () => castVote(state.currentNom, btn.dataset.boost, true));
    $$("[data-pr]").forEach((btn) => btn.onclick = () => runCampaign(btn.dataset.pr, "pr"));
    $$("[data-leak]").forEach((btn) => btn.onclick = () => runCampaign(btn.dataset.leak, "leak"));
    $$("[data-career]").forEach((btn) => btn.onclick = () => doCareer(btn.dataset.career));
    $$("[data-edit]").forEach((btn) => btn.onclick = () => openEditModal(btn.dataset.edit));
    $$("[data-cool]").forEach((btn) => btn.onclick = () => runCooldown(btn.dataset.cool));
    const duelReset = $("#duelReset");
    if (duelReset) duelReset.onclick = () => { state.duelSeries = { step: 0, max: 20, done: false, log: [] }; startDuelSilent(); save(); render(); };
    const duelFinish = $("#duelFinish");
    if (duelFinish) duelFinish.onclick = () => {
      if (!state.duelSeries) state.duelSeries = { step: 0, max: 20, done: false, log: [] };
      state.duelSeries.done = true;
      awardDuelWinners();
      confettiBurst(true);
      save();
      render();
    };
    $$("[data-feed-filter]").forEach((btn) => btn.onclick = () => { state.feedFilter = btn.dataset.feedFilter; render(); });
    const openRound = $("#openRoundBlogger");
    if (openRound) openRound.onclick = () => openRoundBloggerModal();
    const copySeason = $("#copySeason");
    if (copySeason) copySeason.onclick = () => copySeasonCard();
    const nomSearch = $("#nomSearch");
    if (nomSearch) nomSearch.oninput = () => {
      state.nomSearch = nomSearch.value;
      const y = window.scrollY;
      render();
      const again = $("#nomSearch");
      if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
      window.scrollTo(0, y);
    };
    $$("[data-battle]").forEach((btn) => btn.onclick = () => pickBattle(Number(btn.dataset.battle), btn.dataset.win));
    $$("[data-duel]").forEach((btn) => btn.onclick = () => pickDuel(btn.dataset.duel));
    $$("[data-task]").forEach((btn) => btn.onclick = () => doTask(btn.dataset.task));
    const cer = $("#hudCeremony");
    if (cer) cer.onclick = () => startCeremony(false);
    const homeCer = $("#homeCeremony");
    if (homeCer) homeCer.onclick = () => startCeremony(false);
    const rest = $("#restBtn");
    if (rest) rest.onclick = () => { state.career.energy = Math.min(100, (state.career.energy ?? 100) + 25); state.social.energy = state.career.energy; save(); render(); };
    const admin = $("#toggleAdmin");
    if (admin) admin.onclick = () => { state.admin = !state.admin; save(); render(); };
    const catalogSearch = $("#catalogSearch");
    if (catalogSearch) {
      catalogSearch.oninput = () => {
        state.catalogSearch = catalogSearch.value;
        const y = window.scrollY;
        render();
        const again = $("#catalogSearch");
        if (again) {
          again.focus();
          again.setSelectionRange(again.value.length, again.value.length);
        }
        window.scrollTo(0, y);
      };
    }
    const catalogSearchBtn = $("#catalogSearchBtn");
    if (catalogSearchBtn) catalogSearchBtn.onclick = () => { state.catalogSearch = $("#catalogSearch")?.value || ""; state.catalogPage = 1; render(); };
    const catalogSquad = $("#catalogSquad");
    if (catalogSquad) catalogSquad.onchange = () => { state.catalogSquad = catalogSquad.value; state.catalogPage = 1; render(); };
    const catalogPlatform = $("#catalogPlatform");
    if (catalogPlatform) catalogPlatform.onchange = () => { state.catalogPlatform = catalogPlatform.value; state.catalogPage = 1; render(); };
    const catalogSort = $("#catalogSort");
    if (catalogSort) catalogSort.onchange = () => { state.catalogSort = catalogSort.value; state.catalogPage = 1; render(); };
    $$("[data-catalog-sort]").forEach((btn) => btn.onclick = () => {
      state.catalogSort = btn.dataset.catalogSort;
      state.catalogPage = 1;
      render();
    });
    const catalogPrev = $("#catalogPrev");
    if (catalogPrev) catalogPrev.onclick = () => { state.catalogPage = Math.max(1, (state.catalogPage || 1) - 1); render(); };
    const catalogNext = $("#catalogNext");
    if (catalogNext) catalogNext.onclick = () => { state.catalogPage = (state.catalogPage || 1) + 1; render(); };
    const soundToggle = $("#soundToggle");
    if (soundToggle) soundToggle.onclick = () => { state.soundOn = !state.soundOn; save(); render(); };
    const battleReset = $("#battleReset");
    if (battleReset) battleReset.onclick = () => { state.bracket = null; ensureBracket(); save(); render(); };
    $$("[data-replace]").forEach((input) => bindPhotoInput(input, (data) => { state.customPhotos[input.dataset.replace] = data; }));
    const profilePhoto = $("#profilePhoto");
    if (profilePhoto) bindPhotoInput(profilePhoto, (data) => { state.profile.avatar = data; });
    const resetSoft = $("#resetSoft");
    if (resetSoft) resetSoft.onclick = () => resetGame(true);
    const saveSelf = $("#saveSelf");
    if (saveSelf) saveSelf.onclick = () => {
      state.profile.nickname = ($("#editSelfName")?.value || state.profile.nickname).trim() || state.profile.nickname;
      state.profile.gender = $("#editSelfGender")?.value === "f" ? "f" : "m";
      state.profile.squad = $("#editSelfSquad")?.value || state.profile.squad;
      state.career.subs = Math.max(1000, Number($("#editSelfSubs")?.value) || state.career.subs);
        state.career.pop = clampPop($("#editSelfPop")?.value || 55);
        state.career.popReady = true;
      state.hype = Math.max(0, Number($("#editSelfHype")?.value) || 0);
      state.profile.dirs = $$("[data-self-dir]").filter((box) => box.checked).map((box) => box.dataset.selfDir);
      if (state.profile.gender !== "f") state.profile.dirs = state.profile.dirs.filter((id) => id !== "queen");
      if (state.customDuo) state.customDuo.label = `${state.profile.nickname} × ${person(state.customDuo.b)?.name || "партнёр"}`;
      ensureCustomSeasonEntries();
      ensurePlayerInNominations();
      toast("Персонаж обновлён");
      save();
      render();
    };
    const npcPhoto = $("#npcPhoto");
    if (npcPhoto) bindPhotoInput(npcPhoto, (data) => { pendingNpcPhoto = data; });
    const addNpc = $("#addNpc");
    if (addNpc) addNpc.onclick = () => {
      const name = ($("#npcName")?.value || "").trim();
      if (!name) return toast("Впиши имя фонового персонажа");
      const npc = {
        id: "npc-" + Date.now(),
        name,
        nick: name,
        squad: $("#npcSquad")?.value || "solo",
        photo: pendingNpcPhoto,
        gender: "m",
        vibe: "Фоновый персонаж сезона. Им никто не управляет.",
        quote: "Я просто появился в кадре.",
        npc: true
      };
      state.npcs.push(npc);
      pendingNpcPhoto = "";
      unlock("npc");
      pushFeed(`В закулисье появился новый персонаж: ${name}.`);
      save();
      render();
    };
  }

  function runCampaign(nomineeId, kind) {
    const nom = nomById[state.currentNom];
    const row = state.rankings[state.currentNom]?.find((n) => n.id === nomineeId);
    if (!nom || !row) return;
    const usedKey = `${kind}:${state.currentNom}:${nomineeId}`;
    if (!state.campaignUsed) state.campaignUsed = {};
    if (state.campaignUsed[usedKey]) return toast("Это действие уже использовано");
    const energyCost = kind === "pr" ? 12 : 10;
    if ((state.career.energy ?? 100) < energyCost) return toast("Мало энергии персонажа");
    const cost = kind === "pr" ? 350 : 280;
    if (state.hype < cost) return toast("Не хватает хайпа на эту кампанию.");
    setEnergy((state.career.energy ?? 100) - energyCost);
    state.campaignUsed[usedKey] = true;
    state.hype -= cost;
    if (kind === "pr") {
      row.votes += Math.round(votePower() * 0.85);
      state.hype += 40;
      pushFeed(`Пиар-кампания подняла ${nomineeView(nom, nomineeId).title} в «${nom.title}».`);
    } else {
      row.votes = Math.max(1000, row.votes - 16000);
      state.hate += 9;
      pushFeed(`Слив компромата ударил по ${nomineeView(nom, nomineeId).title}. Драма выросла.`);
      if (Math.random() > 0.55) {
        state.hate += 6;
        pushFeed("В ответ прилетел дисс. Зал снова орёт.");
      }
    }
    clampStats();
    playTone("click");
    save();
    render();
  }

  function shiftPlayerSubs(delta) {
    const before = playerSubs();
    if (state.profile.kind === "custom") {
      state.career.subs = Math.max(1000, (state.career.subs || 0) + delta);
    } else {
      const personNow = currentPlayerPerson();
      personNow.subs = Math.max(1000, (personNow.subs || 0) + delta);
      state.liveSubs[personNow.id] = personNow.subs;
      rerankCatalog();
    }
    state.subsDelta = playerSubs() - before;
    if (Math.abs(state.subsDelta) >= 20000) toast(`Подписчики: ${state.subsDelta > 0 ? "+" : ""}${formatSubs(state.subsDelta)}`, true);
    if (playerRank() <= 50) unlock("top50");
    if (state.profile.kind === "custom" && state.career.subs >= 1000000) unlock("million");
  }

  function doCareer(id) {
    const act = careerActions().find((row) => row[0] === id);
    if (!act) return;
    if (state.career.done?.[id]) return toast("Это действие уже выполнено в этом сезоне");
    if ((state.career.energy ?? 100) < act[2]) return toast("Мало энергии персонажа");
    const fail = Math.random() < 0.28;
    const swing = fail ? -Math.round(act[3] * (0.15 + Math.random() * 0.25)) : Math.round(act[3] * (0.7 + Math.random() * 0.6));
    setEnergy((state.career.energy ?? 100) - act[2] + (fail ? 0 : 4));
    if (!(id === "song" && fail)) state.career.done = { ...(state.career.done || {}), [id]: true };
    state.career.actions += 1;
    shiftPlayerSubs(swing);
    shiftPlayerPop(fail ? -1 : (act[4] >= 250 ? 2 : 1));
    state.hype += applyStyleBonus(fail ? Math.round(act[4] * 0.3) : act[4]);
    if (fail) state.hate += 6;
    pushFeed(`${currentPlayerPerson().name}: ${act[1]} — ${fail ? "аудитория просела" : "хайп вырос"}.`, fail ? "move" : "important");
    if (id === "song" && fail) toast("Песня не вышла. Можно попробовать ещё раз.");
    if (id === "song" && !fail) {
      const title = `${currentPlayerPerson().name} — Ночной трек`;
      state.customTrack = { id: "tr-custom", person: playerId(), title, votes: 132000 };
      if (!state.profile.dirs) state.profile.dirs = [];
      if (!state.profile.dirs.includes("music")) state.profile.dirs.push("music");
      ensureCustomSeasonEntries();
      pushFeed(`${title} вышел и попал в номинацию «Трек года».`, "important");
      toast("Песня вышла. Теперь можно бороться за трек года.", true);
    }
    if (state.career.actions >= 5) unlock("energy-hero");
    clampStats();
    playTone("click");
    save();
    render();
  }

  function pickBattle(index, winnerId) {
    ensureBracket();
    const match = state.bracket.matches[index];
    if (!match) return;
    match.winner = winnerId;
    state.battleWins[winnerId] = (state.battleWins[winnerId] || 0) + 1;
    playTone("click");
    if (state.bracket.matches.every((m) => m.winner)) {
      const winners = state.bracket.matches.map((m) => m.winner);
      if (winners.length === 1) {
        state.bracket.champion = winners[0];
        state.bracket.round = "Финал";
        pushFeed(`Баттл выиграл ${person(winners[0])?.name || winners[0]}.`, "important");
        unlock("battle-master");
        confettiBurst(true);
        toast("Баттл закрыт. Пьедестал ТОП-5 уже на сцене.", true);
        playTone("fanfare");
      } else {
        const next = [];
        for (let i = 0; i < winners.length; i += 2) next.push({ a: winners[i], b: winners[i + 1], winner: "" });
        const labels = { 16: "1/16", 8: "1/8", 4: "1/4", 2: "Полуфинал", 1: "Финал" };
        state.bracket.matches = next;
        state.bracket.round = labels[next.length] || "Финал";
      }
    }
    save();
    render();
  }

  let audioCtx = null;
  function playTone(kind) {
    if (!state.soundOn) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      const notes = kind === "fanfare" ? [523, 659, 784, 1046] : kind === "tab" ? [392, 523] : [740];
      notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.05, now + i * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.16);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.18);
      });
    } catch {
      state.soundOn = false;
    }
  }

  function normalizedPercents(nomId) {
    const rows = sortedNominees(nomId);
    const total = totalVotes(nomId);
    const rounded = rows.map((row) => Math.round((row.votes / total) * 1000) / 10);
    const drift = Math.round((100 - rounded.reduce((sum, value) => sum + value, 0)) * 10) / 10;
    if (rounded.length) rounded[0] = Math.round((rounded[0] + drift) * 10) / 10;
    return Object.fromEntries(rows.map((row, index) => [row.id, rounded[index].toFixed(1)]));
  }

  function entropy() {
    const mix = Math.random() + ((Date.now() % 997) / 997) + ((SLAY.hashSeed(`${state.seasonSeed}-${Date.now()}-${Math.random()}`) % 1000) / 1000);
    return mix % 1;
  }

  function liveTick() {
    if (!state.onboarded || !$("#ceremony") || !$("#ceremony").classList.contains("hidden")) return;
    const beforeRank = playerRank();
    const beforeSubs = playerSubs();
    refreshNominationRosters();
    ensurePlayerInNominations();
    SLAY.NOMINATIONS.forEach((nom) => {
      const list = state.rankings[nom.id];
      if (!list) return;
      state.prevRanks[nom.id] = rankIds(list);
      list.forEach((row) => {
        const drift = 1 + (entropy() - 0.5) * 0.016;
        row.votes = Math.max(1500, Math.round(row.votes * drift));
        if (row.id === playerId()) row.votes += Math.round((state.hype || 0) * 1.5 + Math.sqrt(Math.max(10000, playerSubs())) * 2.4);
      });
    });
    SLAY.CATALOG.forEach((creator) => {
      const swing = (entropy() - 0.5) * 0.012;
      const delta = Math.round((creator.subs || 0) * swing) || (entropy() > 0.5 ? 1 : -1) * Math.round(800 + entropy() * 4200);
      creator.subs = Math.max(1000, (creator.subs || 0) + delta);
      state.liveSubs[creator.id] = creator.subs;
    });
    state.feed.forEach((item) => {
      item.likes = (item.likes || 0) + 1 + Math.floor(entropy() * 18);
      if (entropy() > 0.72) item.dislikes = (item.dislikes || 0) + 1;
    });
    if (state.profile.kind === "custom") {
      const dir = entropy() > 0.48 ? 1 : -1;
      state.career.subs = Math.max(1000, (state.career.subs || 0) + Math.round((300 + entropy() * 5000) * dir));
    }
    rerankCatalog();
    state.subsDelta = playerSubs() - beforeSubs;
    state.liveTicks = (state.liveTicks || 0) + 1;
    state.liveLeft = 10;
    if (state.liveTicks >= 10) unlock("live-king");
    if (playerRank() <= 10 && beforeRank > 10) {
      pushFeed(`${currentPlayerPerson().name} ворвался в ТОП-10 каталога.`, "important");
      toast("Выход в ТОП-10!", true);
    } else if (Math.abs(state.subsDelta) >= 12000) {
      pushFeed(`${currentPlayerPerson().name}: резкий ${state.subsDelta > 0 ? "скачок" : "обвал"} подписчиков.`, "move");
      toast(`Резкое движение аудитории: ${state.subsDelta > 0 ? "+" : ""}${formatSubs(state.subsDelta)}`, true);
    }
    const active = document.activeElement;
    const typing = active && ["INPUT", "TEXTAREA", "SELECT"].includes(active.tagName);
    if (!typing) render();
    else {
      const live = $("#liveCount");
      if (live) live.textContent = `Обновление через ${state.liveLeft}с`;
      save();
    }
  }

  function startLiveEngine() {
    if (liveTimer) clearInterval(liveTimer);
    if (liveClock) clearInterval(liveClock);
    liveTimer = setInterval(liveTick, 10000);
    liveClock = setInterval(() => {
      if (!state.onboarded) return;
      state.liveLeft = Math.max(0, (state.liveLeft || 10) - 1);
      state.energyTick = (state.energyTick || 0) + 1;
      if (state.energyTick % 3 === 0 && (state.career.energy ?? 100) < 100) {
        setEnergy((state.career.energy ?? 100) + 1);
        const energyNodes = document.querySelectorAll(".stat");
        energyNodes.forEach((node) => {
          const label = node.querySelector("span");
          const value = node.querySelector("b");
          const bar = node.querySelector(".bar i");
          if (label?.textContent === "Энергия" && value) {
            value.textContent = `${state.career.energy}%`;
            if (bar) bar.style.width = `${state.career.energy}%`;
          }
        });
        const careerBar = document.querySelector(".energy-bar i");
        if (careerBar) careerBar.style.width = `${state.career.energy}%`;
      }
      const live = $("#liveCount");
      if (live) live.textContent = `Обновление через ${state.liveLeft}с`;
    }, 1000);
  }

  function openEditModal(id) {
    const p = person(id);
    if (!p) return;
    const modal = $("#modal");
    modal.classList.remove("hidden");
    modal.innerHTML = `<div class="modal-card glass">
      <h3>Редактировать ${esc(p.name)}</h3>
      <div class="form-row">
        <label>Никнейм<input id="editName" value="${esc(p.name)}"></label>
        <label>Подписчики<input id="editSubs" type="number" value="${p.subs || 0}"></label>
        <label>Сквад<select id="editSquad">${Object.values(SLAY.SQUADS).map((s) => `<option value="${s.id}" ${p.squad === s.id ? "selected" : ""}>${s.name}</option>`).join("")}</select></label>
        <label>Платформа<select id="editPlatform">${["Twitch","YouTube","TikTok","Kick"].map((x) => `<option ${p.platform === x ? "selected" : ""}>${x}</option>`).join("")}</select></label>
        <label>Жанр<input id="editGenre" value="${esc(p.genre || "")}"></label>
        <label>Редкость<select id="editTier">${["LEGENDARY","EPIC","RARE","RISING"].map((x) => `<option ${p.tier === x ? "selected" : ""}>${x}</option>`).join("")}</select></label>
        <label>Ссылка на аватар<input id="editPhoto" value="${esc(p.photo || "")}" placeholder="https://..."></label>
      </div>
      <div class="actions">
        <label class="btn btn-ghost">Файл аватарки<input id="editFile" type="file" accept="image/*" hidden></label>
        <button class="btn btn-gold" id="saveEdit">Сохранить</button>
        <button class="btn btn-ghost" id="closeEdit">Закрыть</button>
      </div>
    </div>`;
    $("#closeEdit").onclick = () => modal.classList.add("hidden");
    $("#editFile").onchange = async () => {
      const file = $("#editFile").files?.[0];
      if (!file) return;
      try { state.customPhotos[id] = await compressFile(file); toast("Аватар загружен"); } catch { toast("Не получилось прочитать файл"); }
    };
    $("#saveEdit").onclick = () => {
      const next = {
        name: ($("#editName").value || p.name).trim(),
        nick: ($("#editName").value || p.nick).trim(),
        subs: Math.max(1000, Number($("#editSubs").value) || p.subs),
        squad: $("#editSquad").value,
        platform: $("#editPlatform").value,
        genre: $("#editGenre").value,
        tier: $("#editTier").value,
        photo: ($("#editPhoto").value || p.photo || "").trim()
      };
      if (p.round) {
        state.roundBloggers = state.roundBloggers.map((b) => b.id === id ? { ...b, ...next } : b);
      } else {
        state.bloggerEdits[id] = { ...(state.bloggerEdits[id] || {}), ...next };
      }
      state.liveSubs[id] = next.subs;
      syncCatalog(state);
      unlock("editor");
      pushFeed(`Карточка ${next.name} обновлена, место в каталоге пересчитано.`, "important");
      modal.classList.add("hidden");
      save();
      render();
    };
  }

  function openRoundBloggerModal() {
    const modal = $("#modal");
    modal.classList.remove("hidden");
    modal.innerHTML = `<div class="modal-card glass">
      <h3>Свой блогер на этот раунд</h3>
      <div class="form-row">
        <label>Никнейм<input id="roundName" maxlength="24" placeholder="KingOfChat"></label>
        <label>Популярность<input id="roundSubs" type="range" min="20000" max="8000000" value="180000"></label>
        <label>Сквад<select id="roundSquad">${Object.values(SLAY.SQUADS).map((s) => `<option value="${s.id}">${s.name}</option>`).join("")}</select></label>
        <label>Платформа<select id="roundPlatform">${["Twitch","YouTube","TikTok","Kick"].map((x) => `<option>${x}</option>`).join("")}</select></label>
        <label>Жанр<input id="roundGenre" value="Шоу"></label>
        <label>Характер<input id="roundVibe" value="Свой вайб сезона"></label>
        <label>Ссылка на аватар<input id="roundPhoto" placeholder="https://..."></label>
        <label>Пресет<select id="roundPreset"><option value="">Градиент сквада</option><option value="gold">Золото</option><option value="cyan">Циан</option><option value="pink">Розовый</option></select></label>
      </div>
      <div class="actions">
        <label class="btn btn-ghost">Файл с ПК<input id="roundFile" type="file" accept="image/*" hidden></label>
        <button class="btn btn-gold" id="saveRound">Добавить в раунд</button>
        <button class="btn btn-ghost" id="closeRound">Закрыть</button>
      </div>
    </div>`;
    let filePhoto = "";
    $("#closeRound").onclick = () => modal.classList.add("hidden");
    $("#roundFile").onchange = async () => {
      const file = $("#roundFile").files?.[0];
      if (!file) return;
      try { filePhoto = await compressFile(file); toast("Аватар готов"); } catch { toast("Не получилось прочитать файл"); }
    };
    $("#saveRound").onclick = () => {
      const name = ($("#roundName").value || "").trim();
      if (!name) return toast("Впиши никнейм");
      const id = `round-${Date.now()}`;
      const blogger = {
        id,
        name,
        nick: name,
        squad: $("#roundSquad").value,
        platform: $("#roundPlatform").value,
        genre: $("#roundGenre").value,
        vibe: $("#roundVibe").value,
        quote: "Я в этом раунде всерьёз.",
        gender: "m",
        subs: Number($("#roundSubs").value) || 180000,
        photo: filePhoto || ($("#roundPhoto").value || "").trim(),
        tags: ["show", "break"],
        round: true,
        real: false
      };
      if (filePhoto) state.customPhotos[id] = filePhoto;
      state.roundBloggers.push(blogger);
      syncCatalog(state);
      injectRoundBloggers(state);
      refreshMaps();
      seedRankings(state);
      pushFeed(`${name} вошёл в сезон как свой блогер раунда.`, "important");
      modal.classList.add("hidden");
      save();
      render();
    };
  }

  function runCooldown(id) {
    if (state.cooldowns[id]) return toast("Уже использовано в этом сезоне");
    state.cooldowns[id] = true;
    const table = {
      promo: { subs: 16000, hype: 180, text: "Пиар-волна прошла по чатам." },
      trend: { subs: 22000, hype: 240, text: "Тренд залетел в рекомендации." },
      inside: { subs: -6000, hype: 120, text: "Инсайд слил хайп, но ударил по доверию." },
      ads: { subs: 19000, hype: 90, text: "Реклама привела новую аудиторию." }
    };
    const act = table[id];
    const energyCost = { promo: 10, trend: 12, inside: 8, ads: 15 }[id] || 10;
    if ((state.career.energy ?? 100) < energyCost) {
      state.cooldowns[id] = false;
      return toast("Мало энергии персонажа");
    }
    setEnergy((state.career.energy ?? 100) - energyCost);
    const fail = Math.random() < 0.25;
    shiftPlayerSubs(fail ? -Math.round(Math.abs(act.subs) * 0.4) : act.subs);
    if (!fail && id !== "inside") shiftPlayerPop(1);
    state.hype += fail ? 20 : act.hype;
    pushFeed(`${currentPlayerPerson().name}: ${act.text}`, fail ? "move" : "important");
    clampStats();
    save();
    render();
  }

  function reactFeed(id, kind) {
    const item = state.feed.find((row, index) => (row.id || String(index)) === String(id));
    if (!item) return;
    if (kind === "like") {
      if (item.likedByMe) return toast("Ты уже поставил лайк этому событию");
      item.likedByMe = true;
      item.likes = (item.likes || 0) + 1;
      state.hype += 12;
      state.loyalty = Math.min(100, state.loyalty + 1);
      toast("Лайк поставлен");
    }
    if (kind === "dislike") {
      if (item.dislikedByMe) return toast("Ты уже поставил дизлайк этому событию");
      item.dislikedByMe = true;
      item.dislikes = (item.dislikes || 0) + 1;
      state.hate = Math.min(100, state.hate + 2);
      toast("Дизлайк поставлен");
    }
    if (kind === "comment") {
      const text = "Чат ответил: сезон ещё не закрыт.";
      item.comments = [...(item.comments || []), text];
      state.hype += 8;
    }
    if (kind === "diss") {
      if (item.dissReplied) return toast("На этот дисс ты уже ответил");
      item.dissReplied = true;
      item.comments = [...(item.comments || []), "Ответ на дисс ушёл в ленту."];
      state.hate += 4;
      state.hype += 30;
      pushFeed(`${currentPlayerPerson().name} ответил на дисс.`, "drama");
      toast("Ответ на дисс улетел в ленту", true);
    }
    clampStats();
    save();
    render();
  }

  function copySeasonCard() {
    const lines = [
      "SLAY KING · карточка сезона",
      `${currentPlayerPerson().name}`,
      `Место: #${playerRank()} / ${SLAY.CATALOG.length}`,
      `Подписчики: ${formatSubs(playerSubs())}`,
      `Хайп: ${state.hype}`,
      `Награды: ${state.achievements.length}`,
      `Голоса: ${votedCount()} / ${NOM_COUNT}`
    ];
    navigator.clipboard.writeText(lines.join("\n")).then(() => toast("Карточка сезона скопирована")).catch(() => toast("Не вышло скопировать"));
  }

  function render() {
    try {
      renderOnboard();
      if (state.onboarded) renderShell();
      save();
    } catch (err) {
      console.error(err);
      toast("Что-то сломалось на экране, но кнопки живы. Обнови страницу, если зависло.");
    }
  }

  function startFeed() {
    if (feedTimer) clearInterval(feedTimer);
    feedTimer = setInterval(() => {
      if (!state.onboarded) return;
      const npc = (state.npcs || [])[0];
      const text = npc && Math.random() > 0.7
        ? `${npc.name} мелькнул в кулуарах и снова пропал.`
        : SLAY.FEED_IDLE[Math.floor(Math.random() * SLAY.FEED_IDLE.length)];
      pushFeed(text);
      const list = $("#feedList");
      if (list) list.innerHTML = state.feed.slice(0, 12).map(feedCard).join("");
      save();
    }, 12000);
  }

  function startParticles() {
    const canvas = $("#particles");
    const ctx = canvas.getContext("2d");
    const dots = Array.from({ length: 48 }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 2 + 0.4, s: Math.random() * 0.3 + 0.05,
      c: ["#F5C542", "#FF2E93", "#00F0FF", "#ffffff"][Math.floor(Math.random() * 4)]
    }));
    const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
    resize();
    addEventListener("resize", resize);
    const frame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((d) => {
        d.y -= d.s / 100;
        if (d.y < -0.02) d.y = 1.02;
        ctx.globalAlpha = 0.55;
        ctx.fillStyle = d.c;
        ctx.beginPath();
        ctx.arc(d.x * canvas.width, d.y * canvas.height, d.r, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(frame);
    };
    frame();
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("button")) playTone(e.target.closest("[data-view]") ? "tab" : "click");
    const reactBtn = e.target.closest("[data-react]");
    if (reactBtn && state.onboarded) {
      e.stopPropagation();
      reactFeed(reactBtn.dataset.feedId, reactBtn.dataset.react);
      return;
    }
    const feedCardEl = e.target.closest("[data-feed]");
    if (feedCardEl && state.onboarded && !e.target.closest("button")) {
      state.feedOpen = state.feedOpen === feedCardEl.dataset.feed ? "" : feedCardEl.dataset.feed;
      save();
      render();
      return;
    }
    const viewBtn = e.target.closest("[data-view]");
    if (viewBtn && state.onboarded) {
      state.view = viewBtn.dataset.view;
      save();
      render();
      return;
    }
    const dilemma = e.target.closest("[data-dilemma]");
    if (dilemma) resolveDilemma(dilemma.dataset.id, dilemma.dataset.dilemma);
    if (e.target.id === "copyCert") copyCert();
    if (e.target.id === "replay") resetGame(true);
    if (e.target.id === "closeCert") {
      $("#ceremony").classList.add("hidden");
      state.view = "home";
      render();
    }
    const certNom = e.target.closest("[data-cert-nom]");
    if (certNom && state.ceremonyDone) {
      $("#ceremony").innerHTML = ceremonyTopHtml(certNom.dataset.certNom);
    }
    if (e.target.id === "backCert") {
      $("#ceremony").innerHTML = certificateHtml();
    }
  });

  document.addEventListener("mousemove", (e) => {
    document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
    document.documentElement.style.setProperty("--my", `${e.clientY}px`);
  });

  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".specular");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  });

  window.addEventListener("DOMContentLoaded", () => {
    setEnergy(Math.min(state.career.energy ?? 100, state.social.energy ?? 100));
    if (state.profile.personId === "niknegrey" || state.profile.nickname === "NikNegrey") {
      state.onboarded = false;
      state.profile.kind = "real";
      state.profile.personId = "";
      state.profile.nickname = "";
    }
    const rebalanceVotes = state.logicRev !== 13;
    if (rebalanceVotes) {
      SLAY.NOMINATIONS.forEach((nom) => {
        state.rankings[nom.id] = nom.nominees.map((row) => ({ id: row.id, votes: row.votes }));
      });
      state.logicRev = 13;
    }
    if (state.onboarded) {
      syncPlayerPop();
      ensureCustomSeasonEntries();
      ensurePlayerInNominations();
      refreshNominationRosters();
      if (rebalanceVotes) reapplyPlayerInfluence();
    }
    startParticles();
    startFeed();
    startLiveEngine();
    render();
  });
})();
