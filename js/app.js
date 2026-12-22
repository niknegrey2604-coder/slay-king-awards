(() => {
  const SAVE_KEY = "slay-king-awards-v3";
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
    niknegrey: "ник негрей niknegrey nik negrey",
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
    catalogSort: "subs",
    catalogPage: 1,
    playPage: 1,
    seasonSeed: "",
    soundOn: true,
    career: { subs: 120000, actions: 0 },
    bracket: null,
    fameSaved: false,
    profile: {
      kind: "real",
      personId: "niknegrey",
      nickname: "NikNegrey",
      squad: "host",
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
    studioLog: []
  });

  let state = load();
  let feedTimer = null;
  let dilemmaLock = false;
  let ceremonyBusy = false;

  function allPeople() {
    return [...SLAY.CATALOG, ...(state.npcs || [])];
  }

  function person(id) {
    return allPeople().find((p) => p.id === id);
  }

  function bootSeason(s) {
    if (!s.seasonSeed) s.seasonSeed = SLAY.newSeasonSeed(localStorage.getItem(LAST_SEED_KEY));
    localStorage.setItem(LAST_SEED_KEY, s.seasonSeed);
    SLAY.applySeason(s.seasonSeed);
    refreshMaps();
    return seedRankings(s);
  }

  function load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return bootSeason(defaultState());
      const parsed = JSON.parse(raw);
      const base = defaultState();
      return bootSeason({
        ...base,
        ...parsed,
        profile: { ...base.profile, ...(parsed.profile || {}) },
        social: { ...base.social, ...(parsed.social || {}) },
        career: { ...base.career, ...(parsed.career || {}) },
        npcs: parsed.npcs || []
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
        { t: nowTime(), text: "Эфир SLAY KING открыт. NikNegrey уже на сцене, конверты запечатаны." },
        { t: nowTime(), text: `Чат ждёт твой вердикт. ${NOM_COUNT} номинаций, один сезон.` }
      ];
    }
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
    return svgAvatar(p.name, p.squad, p.tier);
  }

  function fallbackOfPerson(p) {
    return svgAvatar(p?.name || "SK", p?.squad || "solo", p?.tier || "RISING");
  }

  function imgPerson(p, cls = "") {
    const src = photoOfPerson(p);
    const fb = fallbackOfPerson(p);
    return `<img class="${cls}" src="${src}" alt="${p?.name || "участник"}" data-fallback="${fb}" onerror="this.onerror=null;this.src=this.dataset.fallback">`;
  }

  function nomineeView(nom, nomineeId) {
    if (nom.type === "squad") {
      const sq = squadById[nomineeId];
      const cap = person(sq.captain);
      return { title: sq.name, sub: `Капитан: ${cap?.name || "—"}`, photoHtml: imgPerson(cap, "rank-photo"), people: sq.members.map(person).filter(Boolean) };
    }
    if (nom.type === "duo") {
      const d = duoById[nomineeId];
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
        gender: "m",
        vibe: "Свой персонаж в сезоне SLAY KING.",
        quote: "Я пришёл не смотреть. Я пришёл забирать."
      };
    }
    return person(state.profile.personId) || person("niknegrey");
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

  function toast(text) {
    const wrap = $("#toasts");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = text;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 2600);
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

  function pushFeed(text) {
    state.feed.unshift({ t: nowTime(), text });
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
    state.social.energy = Math.max(0, Math.min(100, Math.round(state.social.energy)));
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
    let power = 22000;
    if (state.profile.role === "judge") power = 34000;
    if (state.profile.style === "drama") power += 4000;
    return power;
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
      if (prev) prev.votes = Math.max(0, prev.votes - votePower());
    }

    state.prevRanks[nomId] = rankIds(state.rankings[nomId]);
    const row = state.rankings[nomId].find((n) => n.id === nomineeId);
    row.votes += votePower() * (boost ? 2 : 1);
    if (!boost) state.votes[nomId] = nomineeId;

    const mySquad = state.profile.squad;
    const squads = relatedSquadIds(nom, nomineeId);
    if (squads.includes(mySquad)) {
      state.loyalty += 6;
      state.loyalVotes += 1;
      state.hype += applyStyleBonus(180);
      pushFeed(`${squadMeta(mySquad).name} кивают: ты сегодня свой.`);
      if (state.loyalVotes >= 5) unlock("squad-loyal");
    } else {
      state.loyalty -= 7;
      state.hate += state.profile.style === "kind" ? 3 : 7;
      pushFeed(`${squadMeta(mySquad).name} в ярости: ты не проголосовал за своих в «${nom.title}».`);
      unlock("traitor");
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
    const pool = SLAY.PEOPLE;
    const a = pool[Math.floor(Math.random() * pool.length)];
    let b = pool[Math.floor(Math.random() * pool.length)];
    while (b.id === a.id) b = pool[Math.floor(Math.random() * pool.length)];
    state.duel = { a: a.id, b: b.id, situation: SLAY.DUEL_SITUATIONS[Math.floor(Math.random() * SLAY.DUEL_SITUATIONS.length)] };
  }

  function pickDuel(winnerId) {
    if (!state.duel) return;
    const win = person(winnerId);
    state.duelWins += 1;
    state.duelStreak += 1;
    state.hype += applyStyleBonus(state.profile.style === "skill" ? 420 : 280);
    if (state.duelWins >= 5) unlock("duel5");
    pushFeed(`Дуэль закрыта: ${win.name} забирает раунд.`);
    clampStats();
    confettiBurst(false);
    startDuelSilent();
    save();
    render();
  }

  function startCeremony(skipShow = false) {
    if (votedCount() < 1) {
      toast("Сначала отдай хотя бы один голос — потом можно открывать конверты.");
      state.view = "noms";
      render();
      return;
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
      return `<div class="feed-item"><b>${nom.title}</b><br>Ты: ${my}<br>Победил: ${win}</div>`;
    }).join("");
    return `<div class="cert">
      <div class="brand-kicker">Итоговая карточка</div>
      <h2>Твой вердикт SLAY KING</h2>
      <p class="lead">${currentPlayerPerson().name} · ${state.profile.role === "judge" ? "главный судья" : "номинант"} · ${playerPlace()}</p>
      <div class="feed-list">${rows}</div>
      <div class="actions">
        <button class="btn btn-gold" id="copyCert">Скопировать итоги</button>
        <button class="btn btn-magenta" id="replay">Сыграть заново</button>
        <button class="btn btn-ghost" id="closeCert">На главную</button>
      </div>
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
    return SLAY.PLAYABLE_IDS.map(person).filter((p) => {
      if (!p) return false;
      if (!q) return true;
      const hay = `${p.name} ${p.nick} ${squadMeta(p.squad).name} ${p.platform || ""} ${p.genre || ""} ${SEARCH_ALIASES[p.id] || ""}`.toLowerCase();
      return hay.includes(q);
    });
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
      <div class="brand-kicker">NikNegrey представляет</div>
      <h1>SLAY KING<br>AWARDS & SIMULATOR</h1>
      <p class="lead">Премия сезона, закулисье и твой вердикт. Выбери звезду или создай себя. NikNegrey стоит первым — за него тоже можно играть.</p>
      <div class="steps">
        <div class="step-pill ${step === 1 ? "on" : ""}">1. Кто ты</div>
        <div class="step-pill ${step === 2 ? "on" : ""}">2. Роль</div>
        <div class="step-pill ${step === 3 ? "on" : ""}">3. Стиль</div>
      </div>
      ${step === 1 ? `
        <div class="choice-grid">
          <button class="choice ${state.profile.kind === "real" ? "on" : ""}" data-kind="real"><strong>Играть за звезду</strong><span class="muted">Поиск, весь хайповый состав и NikNegrey.</span></button>
          <button class="choice ${state.profile.kind === "custom" ? "on" : ""}" data-kind="custom"><strong>Создать своего</strong><span class="muted">Ник, сквад, фото и свой вайб.</span></button>
        </div>
        ${state.profile.kind === "real" ? `
          <div class="search-row">
            <input id="starSearch" value="${esc(state.search || "")}" placeholder="Найти участника: Сатир, Лёха, Раговский...">
            <button class="btn btn-gold search-btn" id="starSearchBtn" type="button" aria-label="Поиск">🔍</button>
          </div>
          <p class="small muted">Найдено: ${playable.length}. NikNegrey стоит первым. Выбери звезду и нажми «Продолжить».</p>
          <div class="people-grid">${playShown.map((p) => `
            <button class="person-pick specular ${state.profile.personId === p.id ? "on" : ""} frame-${p.tier || "RISING"}" data-person="${p.id}">
              ${imgPerson(p)}
              <strong>${esc(p.name)}</strong>
              <span class="small muted">#${p.rank || "—"} · ${esc(squadMeta(p.squad).name)}</span>
              <span class="tier tier-${p.tier || "RISING"}">${p.tier || "RISING"}</span>
            </button>`).join("")}</div>
          <div class="pager">
            <button class="btn btn-ghost" id="playPrev" type="button">Назад</button>
            <span class="small muted">Стр. ${state.playPage || 1} / ${playPages}</span>
            <button class="btn btn-ghost" id="playNext" type="button">Показать ещё</button>
          </div>
        ` : `
          <div class="form-row">
            <label>Никнейм<input id="nickInput" maxlength="24" value="${state.profile.nickname === "NikNegrey" || state.profile.nickname === "Бустер" ? "" : state.profile.nickname}" placeholder="Например, KingOfChat"></label>
            <label>Сквад<select id="squadInput">${Object.values(SLAY.SQUADS).map((s) => `<option value="${s.id}" ${state.profile.squad === s.id ? "selected" : ""}>${s.name}</option>`).join("")}</select></label>
          </div>
          <div class="actions"><label class="btn btn-ghost">Загрузить своё фото<input id="customPhoto" type="file" accept="image/*" hidden></label></div>
          ${state.profile.avatar ? `<img src="${state.profile.avatar}" alt="аватар" style="width:96px;height:96px;border-radius:18px;margin-top:12px;object-fit:cover">` : ""}
        `}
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
      } else if (state.profile.personId === "custom") {
        state.profile.personId = "niknegrey";
      }
      render();
    });
    $$("[data-person]").forEach((btn) => btn.onclick = () => {
      const p = person(btn.dataset.person);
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
    const nick = $("#nickInput");
    if (nick) nick.oninput = () => { state.profile.nickname = nick.value; };
    const squad = $("#squadInput");
    if (squad) squad.onchange = () => { state.profile.squad = squad.value; };
    const photo = $("#customPhoto");
    if (photo) bindPhotoInput(photo, (data) => { state.profile.avatar = data; });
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
      }
      state.onboarded = true;
      state.view = "home";
      pushFeed(`${state.profile.nickname} вошёл в зал как ${state.profile.role === "judge" ? "главный судья" : "номинант"}.`);
      save();
      render();
    };
  }

  function hudHtml() {
    const p = currentPlayerPerson();
    return `<div class="hud-user">
        <img src="${playerPhoto()}" alt="${p.name}" data-fallback="${fallbackOfPerson(p)}" onerror="this.onerror=null;this.src=this.dataset.fallback">
        <div><b>${p.name}</b><span class="small muted">${state.profile.role === "judge" ? "Главный судья" : "Номинант"} · ${squadMeta(state.profile.squad).name}</span></div>
      </div>
      <div class="stats">
        <div class="stat"><span>Хайп</span><b>${state.hype}</b></div>
        <div class="stat"><span>Хейт / драма</span><b>${state.hate}</b><div class="bar"><i style="width:${state.hate}%"></i></div></div>
        <div class="stat"><span>Верность скваду</span><b>${state.loyalty}</b><div class="bar"><i style="width:${state.loyalty}%"></i></div></div>
        <div class="stat"><span>Голоса</span><b>${votedCount()} / ${NOM_COUNT}</b><div class="bar"><i style="width:${(votedCount() / NOM_COUNT) * 100}%"></i></div></div>
      </div>
      <div class="actions" style="margin:0">
        <button class="btn btn-ghost" id="soundToggle">${state.soundOn ? "Звук вкл" : "Звук выкл"}</button>
        <button class="btn btn-gold" id="hudCeremony">Церемония</button>
      </div>`;
  }

  function navHtml() {
    return [
      ["home", "Сцена"], ["noms", "Номинации"], ["catalog", "Каталог 300"], ["career", "Карьера"],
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
        <p class="lead">Сид сезона: ${esc(state.seasonSeed)}. Пока церемония не началась, голосуй, качай карьеру и заходи в каталог 300. Ведущий вечера — NikNegrey.</p>
        <div class="actions">
          <button class="btn btn-gold" data-view="noms">К номинациям</button>
          <button class="btn btn-cyan" data-view="catalog">Каталог 300</button>
          <button class="btn btn-ghost" data-view="career">Карьера</button>
          <button class="btn btn-magenta" id="homeCeremony">ЗАПУСТИТЬ ЦЕРЕМОНИЮ</button>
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
      <div class="filters">${filters.map(([id, label]) => `<button class="chip ${state.nomFilter === id ? "on" : ""}" data-filter="${id}">${label}</button>`).join("")}</div>
      <div class="nom-grid">${list.map((n) => `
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
      const pct = ((row.votes / totalVotes(nom.id)) * 100).toFixed(1);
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
          ${!self ? `<button class="btn btn-ghost" data-pr="${row.id}">Пиар</button><button class="btn btn-ghost" data-leak="${row.id}">Слив</button>` : ""}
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

  function duelView() {
    if (!state.duel) startDuelSilent();
    const a = person(state.duel.a);
    const b = person(state.duel.b);
    return `<section class="glass panel">
      <h2>Дуэль / Версус</h2>
      <p class="lead">${state.duel.situation}</p>
      <p class="small muted">Побед: ${state.duelWins} · серия: ${state.duelStreak}</p>
      <div class="duel-wrap" style="margin-top:16px">
        <button class="glass duel-card" data-duel="${a.id}">${imgPerson(a, "duel-photo")}<h3>${a.name}</h3><p class="small muted">${squadMeta(a.squad).name}</p></button>
        <div class="vs">VS</div>
        <button class="glass duel-card" data-duel="${b.id}">${imgPerson(b, "duel-photo")}<h3>${b.name}</h3><p class="small muted">${squadMeta(b.squad).name}</p></button>
      </div>
    </section>`;
  }

  function feedView() {
    return `<section class="glass panel"><h2>Лента и сливы</h2><div class="feed-list">${state.feed.map((f) => `<div class="feed-item"><time>${f.t}</time>${f.text}</div>`).join("")}</div></section>`;
  }

  function studioView() {
    return `<section class="glass panel">
      <h2>Студия и соцсети</h2>
      <p class="lead">Пока конверты тёплые, качай каналы. Задания тратят энергию и дают хайп.</p>
      <div class="stats" style="margin:12px 0">
        <div class="stat"><span>YouTube</span><b>${state.social.yt}</b></div>
        <div class="stat"><span>TikTok</span><b>${state.social.tt}</b></div>
        <div class="stat"><span>Telegram</span><b>${state.social.tg}</b></div>
        <div class="stat"><span>Энергия</span><b>${state.social.energy}</b><div class="bar"><i style="width:${state.social.energy}%"></i></div></div>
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
    if (state.social.energy < t.energy) return toast("Мало энергии. Передохни.");
    state.social.energy -= t.energy;
    state.social.yt += t.yt;
    state.social.tt += t.tt;
    state.social.tg += t.tg;
    state.hype += applyStyleBonus(t.hype);
    if (t.hate) state.hate += t.hate;
    state.social.tasks += 1;
    state.studioLog.unshift(`${t.name}: +${t.hype} хайпа, каналы подросли.`);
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
    if (state.catalogSort === "subs") list = [...list].sort((a, b) => (b.subs || 0) - (a.subs || 0));
    if (state.catalogSort === "pop") list = [...list].sort((a, b) => (a.rank || 999) - (b.rank || 999));
    if (state.catalogSort === "random") {
      const rand = SLAY.mulberry32(SLAY.hashSeed(`${state.seasonSeed}-catalog`));
      list = [...list].sort(() => rand() - 0.5);
    }
    return list;
  }

  function catalogView() {
    const list = catalogFiltered();
    const pages = Math.max(1, Math.ceil(list.length / 24));
    if (state.catalogPage > pages) state.catalogPage = pages;
    const shown = pageSlice(list, state.catalogPage || 1);
    return `<section class="glass panel">
      <h2>Каталог 300</h2>
      <p class="lead">Рейтинг сезона от #1 до #${SLAY.CATALOG.length}. Ищи по нику, фильтруй сквад и платформу.</p>
      <div class="search-row">
        <input id="catalogSearch" value="${esc(state.catalogSearch || "")}" placeholder="Найти любого: Сатир, Лёха, MrBeast...">
        <button class="btn btn-gold search-btn" id="catalogSearchBtn" type="button" aria-label="Поиск">🔍</button>
      </div>
      <div class="filters-row">
        <label>Сквад<select id="catalogSquad"><option value="all">Все сквады</option>${Object.values(SLAY.SQUADS).map((s) => `<option value="${s.id}" ${state.catalogSquad === s.id ? "selected" : ""}>${s.name}</option>`).join("")}</select></label>
        <label>Платформа<select id="catalogPlatform"><option value="all">Все платформы</option>${["Twitch","YouTube","TikTok","Kick"].map((p) => `<option ${state.catalogPlatform === p ? "selected" : ""}>${p}</option>`).join("")}</select></label>
        <label>Сортировка<select id="catalogSort">
          <option value="subs" ${state.catalogSort === "subs" ? "selected" : ""}>По подписчикам #1→#300</option>
          <option value="pop" ${state.catalogSort === "pop" ? "selected" : ""}>По популярности</option>
          <option value="random" ${state.catalogSort === "random" ? "selected" : ""}>Случайный порядок</option>
        </select></label>
        <label>Админ<button class="btn ${state.admin ? "btn-lime" : "btn-ghost"}" id="toggleAdmin">${state.admin ? "Админ включён" : "Включить админ-режим"}</button></label>
      </div>
      <p class="small muted">Найдено: ${list.length}</p>
      <div class="catalog-grid" style="margin-top:14px">${shown.map((p) => `
        <article class="glass catalog-card specular frame-${p.tier || "RISING"}">
          ${imgPerson(p)}
          <strong>${esc(p.name)}</strong>
          <div class="small muted">#${p.rank || "фон"} · ${formatSubs(p.subs || 0)} · ${esc(p.platform || "сцена")}</div>
          <div class="small muted">${esc(squadMeta(p.squad).name)}${p.npc ? " · фон" : ""} · ${esc(p.genre || "")}</div>
          <span class="tier tier-${p.tier || "RISING"}">${p.tier || "NPC"}</span>
          <label class="btn btn-ghost" style="margin-top:8px;display:inline-block">Своё фото<input type="file" accept="image/*" hidden data-replace="${p.id}"></label>
        </article>`).join("")}</div>
      <div class="pager">
        <button class="btn btn-ghost" id="catalogPrev">Назад</button>
        <span class="small muted">Стр. ${state.catalogPage || 1} / ${pages}</span>
        <button class="btn btn-cyan" id="catalogNext">Показать ещё</button>
      </div>
    </section>`;
  }

  function careerView() {
    const rank = state.profile.kind === "custom" ? catalogRankOfCustom() : (currentPlayerPerson().rank || "—");
    const subs = state.profile.kind === "custom" ? state.career.subs : (currentPlayerPerson().subs || 0);
    const actions = [
      ["stream", "Запустить 12-часовой стрим", 18000, 260],
      ["feat", "Записать фит с топом", 24000, 320],
      ["beef", "Спровоцировать биф в Telegram", 9000, 180],
      ["challenge", "Сделать безумный челлендж", 21000, 300]
    ];
    return `<section class="glass panel">
      <h2>Карьера: Road to #1</h2>
      <p class="lead">${state.profile.kind === "custom" ? "Свой персонаж стартует с хвоста рейтинга и поднимается активностями." : "За звезду можно качать хайп, а место в каталоге уже задано сезоном."}</p>
      <div class="stats">
        <div class="stat"><span>Место</span><b>#${rank}</b></div>
        <div class="stat"><span>Подписчики</span><b>${formatSubs(subs)}</b></div>
        <div class="stat"><span>Активности</span><b>${state.career.actions}</b></div>
        <div class="stat"><span>Хайп</span><b>${state.hype}</b></div>
      </div>
      <div class="nom-grid" style="margin-top:14px">${actions.map(([id, name, gain, hype]) => `
        <article class="glass nom-card specular">
          <h3>${name}</h3>
          <p class="small muted">+${formatSubs(gain)} подписчиков · +${hype} хайпа</p>
          <button class="btn btn-gold" data-career="${id}">Сделать</button>
        </article>`).join("")}</div>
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
      <p class="lead">Рейтинг считается по среднему месту участников из каталога 300.</p>
      <div class="rank-list">${rows.map((row, i) => `
        <div class="rank-row ${i === 0 ? "leader" : ""}">
          <div class="place">${i + 1}</div>
          <div></div>
          <div class="rank-info"><b>${row.squad.name}</b><span class="small muted">${row.members} чел. · среднее место ${row.avg.toFixed(1)} · ${formatSubs(row.subs)}</span></div>
        </div>`).join("")}</div>
    </section>`;
  }

  function ensureBracket() {
    if (state.bracket?.seed === state.seasonSeed && state.bracket.matches) return;
    const rand = SLAY.mulberry32(SLAY.hashSeed(`${state.seasonSeed}-battle`));
    const pool = [...SLAY.CATALOG].sort(() => rand() - 0.5).slice(0, 16);
    const matches = [];
    for (let i = 0; i < 16; i += 2) matches.push({ a: pool[i].id, b: pool[i + 1].id, winner: "" });
    state.bracket = { seed: state.seasonSeed, round: "1/8", matches, champion: "" };
  }

  function battleView() {
    ensureBracket();
    const b = state.bracket;
    if (b.champion) {
      const champ = person(b.champion);
      return `<section class="glass panel"><h2>Баттл закрыт</h2><p class="lead">Победитель сетки: ${esc(champ?.name || b.champion)}</p><button class="btn btn-gold" id="battleReset">Новая сетка</button></section>`;
    }
    return `<section class="glass panel">
      <h2>Баттл · ${b.round}</h2>
      <p class="lead">Выбери, кто проходит дальше. Сетка собрана из каталога 300.</p>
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
      </div>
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
    $("#feedList").innerHTML = state.feed.slice(0, 12).map((f) => `<div class="feed-item"><time>${f.t}</time>${f.text}</div>`).join("");
    $("#mobileNav").innerHTML = [["home","Сцена"],["noms","Топ"],["catalog","300"],["battle","Баттл"],["feed","Лента"],["profile","Я"]]
      .map(([id, label]) => `<button type="button" class="${state.view === id || (id === "noms" && state.view === "nom") ? "on" : ""}" data-view="${id}">${label}</button>`).join("");

    $$("[data-filter]").forEach((btn) => btn.onclick = () => { state.nomFilter = btn.dataset.filter; render(); });
    $$("[data-open-nom]").forEach((btn) => btn.onclick = () => { state.currentNom = btn.dataset.openNom; state.view = "nom"; save(); render(); });
    $$("[data-vote]").forEach((btn) => btn.onclick = () => castVote(state.currentNom, btn.dataset.vote, false));
    $$("[data-boost]").forEach((btn) => btn.onclick = () => castVote(state.currentNom, btn.dataset.boost, true));
    $$("[data-pr]").forEach((btn) => btn.onclick = () => runCampaign(btn.dataset.pr, "pr"));
    $$("[data-leak]").forEach((btn) => btn.onclick = () => runCampaign(btn.dataset.leak, "leak"));
    $$("[data-career]").forEach((btn) => btn.onclick = () => doCareer(btn.dataset.career));
    $$("[data-battle]").forEach((btn) => btn.onclick = () => pickBattle(Number(btn.dataset.battle), btn.dataset.win));
    $$("[data-duel]").forEach((btn) => btn.onclick = () => pickDuel(btn.dataset.duel));
    $$("[data-task]").forEach((btn) => btn.onclick = () => doTask(btn.dataset.task));
    const cer = $("#hudCeremony");
    if (cer) cer.onclick = () => startCeremony(false);
    const homeCer = $("#homeCeremony");
    if (homeCer) homeCer.onclick = () => startCeremony(false);
    const rest = $("#restBtn");
    if (rest) rest.onclick = () => { state.social.energy = Math.min(100, state.social.energy + 25); save(); render(); };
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
    const cost = kind === "pr" ? 350 : 280;
    if (state.hype < cost) return toast("Не хватает хайпа на эту кампанию.");
    state.hype -= cost;
    if (kind === "pr") {
      row.votes += 18000;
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

  function doCareer(id) {
    const table = {
      stream: { subs: 18000, hype: 260, hate: 2 },
      feat: { subs: 24000, hype: 320, hate: 1 },
      beef: { subs: 9000, hype: 180, hate: 10 },
      challenge: { subs: 21000, hype: 300, hate: 4 }
    };
    const act = table[id];
    if (!act) return;
    if (state.profile.kind === "custom") state.career.subs += act.subs;
    state.career.actions += 1;
    state.hype += applyStyleBonus(act.hype);
    state.hate += act.hate;
    pushFeed(`${currentPlayerPerson().name} закрыл карьерный ход и качнул аудиторию.`);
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
    playTone("click");
    if (state.bracket.matches.every((m) => m.winner)) {
      const winners = state.bracket.matches.map((m) => m.winner);
      if (winners.length === 1) {
        state.bracket.champion = winners[0];
        state.bracket.round = "Финал";
        pushFeed(`Баттл выиграл ${person(winners[0])?.name || winners[0]}.`);
        playTone("fanfare");
      } else {
        const next = [];
        for (let i = 0; i < winners.length; i += 2) next.push({ a: winners[i], b: winners[i + 1], winner: "" });
        const labels = { 8: "1/8", 4: "1/4", 2: "Полуфинал", 1: "Финал" };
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
      if (list) list.innerHTML = state.feed.slice(0, 12).map((f) => `<div class="feed-item"><time>${f.t}</time>${f.text}</div>`).join("");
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
    startParticles();
    startFeed();
    render();
  });
})();
