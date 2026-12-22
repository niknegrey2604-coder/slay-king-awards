window.SLAY = window.SLAY || {};

SLAY.SQUADS = {
  host: { id: "host", name: "ШТАБ ПРЕМИИ", color: "#F5C542", glow: "rgba(245,197,66,.45)" },
  hazyaeva: { id: "hazyaeva", name: "ХАЗЯЕВА", color: "#F5C542", glow: "rgba(245,197,66,.45)" },
  freak: { id: "freak", name: "FREAK SQUAD", color: "#FF2E93", glow: "rgba(255,46,147,.45)" },
  freakland: { id: "freakland", name: "FREAKLAND", color: "#B6FF3B", glow: "rgba(182,255,59,.4)" },
  irl: { id: "irl", name: "IRL ЛЕГЕНДЫ", color: "#00F0FF", glow: "rgba(0,240,255,.4)" },
  queens: { id: "queens", name: "КОРОЛЕВЫ", color: "#FF7AD9", glow: "rgba(255,122,217,.45)" },
  solo: { id: "solo", name: "ОДИНОЧКИ", color: "#9B8CFF", glow: "rgba(155,140,255,.4)" },
  show: { id: "show", name: "ШОУ-ЦЕХ", color: "#FF8A3D", glow: "rgba(255,138,61,.4)" },
  youtube: { id: "youtube", name: "YOUTUBE", color: "#FF4D4D", glow: "rgba(255,77,77,.4)" },
  cs: { id: "cs", name: "CS-СЦЕНА", color: "#7CFFB2", glow: "rgba(124,255,178,.4)" }
};

SLAY.STYLES = [
  { id: "kind", name: "Добряк", desc: "Чат тебя любит, хейт почти не липнет." },
  { id: "drama", name: "Король драмы", desc: "Любой голос превращается в сериал." },
  { id: "hype", name: "Хайпожор", desc: "Больше хайпа за движ, но и шума больше." },
  { id: "skill", name: "Скилловый", desc: "Дуэли и шоу-матчи дают жирный буст." }
];

function P(id, name, nick, squad, photo, gender, vibe, quote) {
  return { id, name, nick, squad, photo, gender, vibe, quote };
}

SLAY.PEOPLE = [
  P("niknegrey", "NikNegrey", "niknegrey", "host", "avatars/niknegrey.png", "m", "Создатель SLAY KING. Кот в фуражке, который собрал весь этот зал.", "Конверты тёплые. Зал мой."),
  P("dangerlyoha", "Денжер Лёха", "DangerLyoha", "solo", "avatars/dangerlyoha.png", "m", "SLAY KING 2026. Тихий заход, громкий финал.", "Корона уже была в чате, я просто забрал её со сцены."),
  P("ragovsky", "Влад Раговский", "Ragovsky", "show", "avatars/ragovsky.jpg", "m", "Влоги, «Обыск» и трек «Кондиции», который крутили все.", "Если шоу живое, статуэтка сама найдётся."),
  P("satir", "Сатир", "Satyr", "show", "avatars/satir.jpg", "m", "Пародии, стендап и умение сломать даже чужой ПК.", "Если зал смеётся, значит я уже победил."),
  P("buster", "Бустер", "Buster", "freak", "avatars/buster.png", "m", "Главный шоумен тусовки, орёт так, что софиты дрожат.", "Это не премия. Это рейд на весь Twitch."),
  P("evelone", "Эвелон", "Evelone", "freak", "avatars/evelone.png", "m", "Капитан FREAK SQUAD и режиссёр больших шоу-матчей.", "Если кубок мой, значит сцена тоже моя."),
  P("frametamer", "Фрейм Теймер", "Frame Tamer", "hazyaeva", "avatars/frametamer.png", "m", "Оператор, который сам стал главным кадром.", "Сначала свет, потом хайп, потом статуэтка."),
  P("exile", "Эксайл", "Exile", "hazyaeva", "avatars/exile.png", "m", "YouTube-челленджи, аниме-вайб и залы на миллионы.", "Я не опоздал. Я вышел на бис."),
  P("gensyxa", "Генсуха", "GENSYXA", "queens", "avatars/gensyxa.png", "f", "Королева прямоты: один взгляд, и чат уже в стойке.", "Корона не жмёт, если её нести спокойно."),
  P("kussia", "Каша", "Kussia", "solo", "avatars/kussia.png", "m", "Мем-машина, у которой даже каша звучит как панчлайн.", "Я не токсик. Я просто хорошо прожарен."),
  P("gubinho", "Губиньо", "Gubinho", "irl", "avatars/gubinho.jpg", "m", "Футбольный дуэт, который орёт гол громче стадиона.", "Пенальти в прямом эфире — это тоже IRL."),
  P("zubarev", "Зубарев", "zubarefff", "irl", "avatars/zubarev.png", "m", "Ночные эфиры, дым, характер и улица без фильтров.", "Пока город спит, я уже в топе."),
  P("litvin", "Литвин", "LITVIN", "irl", "avatars/litvin.jpg", "m", "YouTube-гигант, который превращает любой движ в блокбастер.", "Если ролик залетел, статуэтка догонит."),
  P("steel", "Стил", "Steel", "irl", "avatars/steel.png", "m", "IRL без страховки: город, люди, хаос и харизма.", "Сцена большая, а улица всё равно честнее."),
  P("strogo", "Строго", "StRoGo", "cs", "avatars/strogo.png", "m", "CS-машина: холодная голова, горячий чат.", "Клач важнее пафоса. Но статуэтку тоже заберу."),
  P("tenderlybae", "Амина", "Tenderlybae", "queens", "avatars/tenderlybae.png", "f", "Мягкий вайб, жёсткий онлайн и кот в кадре.", "Можно быть нежной и всё равно забрать зал."),
  P("dilara", "Дилара", "Dilara", "queens", "avatars/dilara.jpg", "f", "Глянец, характер и умение держать камеру.", "Красиво — не значит тихо."),
  P("koresh", "Кореш", "Koreshzy", "hazyaeva", "avatars/koresh.png", "m", "Сердце Хазяев: движ, юмор и вечный движняк.", "Сквад не голосует. Сквад забирает."),
  P("paradeevich", "Парадеевич", "Paradeev1ch", "hazyaeva", "avatars/paradeevich.png", "m", "IRL-хаос, белые волосы и вечный движ по городу.", "Если охрана орёт, значит контент удался."),
  P("kuertov", "Куертов", "Kuertov", "hazyaeva", "avatars/kuertov.jpg", "m", "Спокойный вайб Хазяев, который внезапно взрывает чат.", "Я не кричу. Я просто захожу в топ."),
  P("drake", "Дрейк", "drakeoffc", "solo", "avatars/drake.png", "m", "Марафоны, интерактивы и ночи, которые не кончаются.", "Пора спать? Это кнопка для слабых."),
  P("a4", "Влад А4", "A4", "youtube", "avatars/a4.jpg", "m", "Король семейного YouTube и безумных бюджетов.", "Если челлендж, то на весь стадион."),
  P("mafanya", "Мафаня", "Mafanya", "solo", "avatars/mafanya.png", "m", "Чат-рулетка, провокация и питерский Just Chatting.", "Я не токсичный. Я честный на максималках."),
  P("opka", "Пятёрка", "5opka", "freakland", "avatars/opka.jpg", "m", "42, братуха: мем, Minecraft и армия чата.", "42 — это не число. Это приговор топу."),
  P("sasavot", "Сасавот", "sasavot", "solo", "avatars/sasavot.jpg", "m", "Тёплый Just Chatting, который внезапно забирает корону.", "Я просто поговорил. А зал уже орёт."),
  P("bratishkin", "Братишкин", "bratishkinoff", "solo", "avatars/bratishkin.png", "m", "Олдскул Twitch, королевские сезоны и вечный прайм.", "Дед в чате, король на сцене."),
  P("morphe", "Морфи", "morphe_ya", "queens", "avatars/morphe.png", "f", "Королева прошлых сезонов и вечный претендент на трон.", "Корона любит тех, кто не просит тишины."),
  P("byowl", "Юля", "by_Owl", "queens", "avatars/byowl.png", "f", "Косплей, характер и химия, которую видно без слов.", "Образ готов. Осталось забрать зал."),
  P("korya", "Коря", "Korya", "queens", "avatars/korya.png", "f", "Яркий стрим, дерзкий юмор и свой стиль.", "Очки надела — значит, уже в финале."),
  P("morphilina", "Морфилина", "Morphilina", "queens", "avatars/morphilina.png", "f", "Тёмный эстетичный вайб и тихая сила.", "Мне не нужен крик, чтобы меня услышали."),
  P("gaechka", "Гаечка", "Gaechka", "queens", "avatars/gaechka.png", "f", "Лёгкий Just Chatting и своя тёплая банда.", "Чат дома. Корона — бонус."),
  P("yuuechka", "Юечка", "Yuuechka", "queens", "avatars/yuuechka.png", "f", "Нежный кадр, цепкий онлайн.", "Я не спорю с топом. Я в него захожу."),
  P("iceicell", "Айсайселл", "Iceicell", "queens", "avatars/iceicell.png", "f", "Холодный визуал и горячий чат.", "Лёд тоже умеет слепить софиты."),
  P("akuliych", "Акулич", "akuliych", "queens", "avatars/akuliych.png", "f", "Музыка, аниме-вайб и треки, которые разлетаются.", "Если трек в чарте, статуэтка рядом."),
  P("shadowkek", "Шадоукек", "shadowkekw", "cs", "avatars/shadowkek.jpg", "m", "CS-звезда и вечный претендент на шоу-матчи.", "Раунд мой, даже если чат орёт."),
  P("anar", "Анар", "anarabdullaev", "irl", "avatars/anar.png", "m", "IRL и прорыв, который нельзя не заметить.", "Я не ворвался. Я просто остался в топе."),
  P("leva", "Лева", "leva2k", "irl", "avatars/leva.png", "m", "Путешествия, IRL и большой YouTube-размах.", "Мир большой, а эфир всё равно мой."),
  P("t2x2", "Т2х2", "t2x2", "solo", "avatars/t2x2.png", "m", "Прорыв, который стал своим в любом чате.", "Меня сложно не узнать. И сложно обойти."),
  P("deepins", "Дипинс", "deepins02", "solo", "avatars/deepins.png", "m", "Огромная аудитория и спокойный прайм.", "Цифры не врут. Зал тоже."),
  P("recrent", "Рекрент", "recrent", "solo", "avatars/recrent.png", "m", "Мультигейминг без выходных.", "Я просто играю. Топ сам подъезжает."),
  P("lixxx", "Ликс", "dmitry_lixxx", "irl", "avatars/lixxx.png", "m", "Шоу, фейлы и харизма на грани.", "Если упал — значит, будет клип."),
  P("guac", "Гуакамолли", "guacamolemolly", "freakland", "avatars/guac.png", "m", "Главный оппонент мема 42 и свой культ чата.", "52 тоже умеет орать."),
  P("jesus", "Иисус", "jesusavgn", "solo", "avatars/jesus.png", "m", "Олдскул, обзоры и голос, который знает весь YouTube.", "Я тут дольше, чем ваши праймы."),
  P("mazel", "Мазеллов", "mazellovvv", "show", "avatars/mazel.png", "m", "Музыка, шоу и свой странный прайм.", "Трек зашёл — значит, сезон мой."),
  P("ravshan", "Равшан", "ravshann", "irl", "avatars/ravshan.png", "m", "Коллабы, движ и вечный IRL-вайб.", "Нас трое, а хайпа как у стадиона."),
  P("gorilla", "Данила Горилла", "danila_gorilla", "hazyaeva", "avatars/gorilla.png", "m", "Новая кровь Хазяев и громкий IRL.", "Я не запасной. Я в составе."),
  P("n3ko", "Некоглай", "n3koglai", "solo", "avatars/n3ko.png", "m", "Тикток-король, который переехал в большой эфир.", "Один ролик — и ты уже в рекомендациях."),
  P("rostik", "Ростик", "rostislav_999", "solo", "avatars/rostik.png", "m", "Дота-король нескольких сезонов SLAY.", "Фонтан не спит. Я тоже."),
  P("sky", "Скай", "skywhywalker", "cs", "avatars/sky.png", "m", "CS-олдскул и холодный аим.", "Я не кричу. Я закрываю карту."),
  P("chopper", "Чоппер", "chopperinho", "cs", "avatars/chopper.png", "m", "Капитанский вайб и шоу-матчи.", "Тактика сначала, хайп потом."),
  P("dread", "Дред", "dreadztv", "solo", "avatars/dread.png", "m", "Хорроры, ночь и чат, который боится вместе с ним.", "Скример — это тоже контент."),
  P("silver", "Сильвер", "silvername", "solo", "avatars/silver.png", "m", "Дота, характер и вечный онлайн.", "Я могу быть токсичным. Могу быть легендой."),
  P("stray", "Стрей", "stray228", "solo", "avatars/stray.png", "m", "Дота-олдскул и свой культ.", "228 — это не число. Это эпоха."),
  P("alina", "Алина Рин", "AlinaRin", "queens", "avatars/alina.png", "f", "Косплей, характер и своя большая сцена.", "Образ готов. Голос тоже."),
  P("kuplinov", "Куплинов", "Kuplinov", "youtube", "avatars/kuplinov.jpg", "m", "Голос детства YouTube и бесконечные летсплеи.", "Я просто комментирую. А вы уже выросли."),
  P("brian", "Брайан", "TheBrianMaps", "youtube", "avatars/brian.jpg", "m", "Скетчи, карты и свой узнаваемый юмор.", "Если смешно — значит, залетело."),
  P("eeoneguy", "Ивангай", "EeOneGuy", "youtube", "avatars/eeoneguy.jpg", "m", "Легенда старого YouTube, которую всё ещё знают.", "Прайм не удаляют. Его пересматривают."),
  P("edison", "Эдисон", "EdisonPts", "youtube", "avatars/edison.jpg", "m", "Minecraft, перец и огромная детская аудитория.", "Сервер жив, пока я в кадре."),
  P("ivanzolo", "Иван Золо", "IvanZolo", "youtube", "avatars/ivanzolo.jpg", "m", "Человек-мем, косплей и хаос в кадре.", "Я не странный. Я просто в образе."),
  P("mellsher", "Мелшер", "MellSher", "show", "avatars/mellsher.jpg", "m", "Треки с Пятёркой и свой музыкальный прайм.", "XXL — это не размер. Это чарт."),
  P("helix", "Хелин", "Hellyeahplay", "youtube", "avatars/helix.jpg", "m", "Летсплеи и свой тёплый YouTube-вайб.", "Ещё одна серия — и спать. Шучу."),
  P("wylsa", "Вилсаком", "Wylsacom", "youtube", "avatars/wylsa.jpg", "m", "Техноблог, который знает каждый, кто выбирал телефон.", "Распаковка тоже может быть шоу."),
  P("melstroy", "Мелстрой", "Mellstroy", "show", "avatars/melstroy.png", "m", "Хайп без тормозов и вечный скандальный онлайн.", "Если тихо — значит, это не я."),
  P("stint", "Стинт", "Stint", "solo", "avatars/stint.png", "m", "Свой мемный вайб и узнаваемый чат.", "Я тут, даже если меня не сразу видно."),
  P("utopia", "Utopia Show", "UtopiaShow", "youtube", "avatars/utopia.jpg", "m", "Научпоп, который смотрит весь YouTube.", "Вопрос важнее короны. Но корону тоже возьму."),
  P("coffi", "Коффи", "Coffi", "youtube", "avatars/coffi.jpg", "m", "Летсплеи, ор и свой узнаваемый персонаж.", "Если смешно — значит, ролик уже в топе."),
  P("nix", "Никс", "Nix", "youtube", "avatars/nix.jpg", "m", "Дота-аналитика и голос большой сцены.", "Сначала разбор, потом статуэтка."),
  P("justns", "Джаст", "Just_NS", "youtube", "avatars/justns.jpg", "m", "Настолки, шоу и свой культ YouTube.", "Партия не закончена, пока зал не проголосовал."),
  P("usachev", "Усачев", "UsachevToday", "youtube", "avatars/usachev.jpg", "m", "Тревел и шоу, которые знает весь YouTube.", "Мир большой, а премия всё равно моя."),
  P("oblomoff", "Обломов", "Oblomoff", "youtube", "avatars/oblomoff.jpg", "m", "Еда, обзоры и свой гастрономический прайм.", "Сначала вкус, потом голос зала."),
  P("maslennikov", "Дима Масленников", "Maslennikov", "youtube", "avatars/maslennikov.jpg", "m", "Квесты, страх и огромный YouTube.", "Если страшно — значит, выпуск удался."),
  P("marmok", "Мармок", "Marmok", "youtube", "", "m", "Баги, фейлы и голос, который знает весь YouTube.", "Если сломалось — значит, будет ролик."),
  P("warpath", "Варпач", "Warpath", "youtube", "", "m", "Жёсткие разборы и свой YouTube-прайм.", "Сначала правда, потом хайп."),
  P("jove", "Джов", "Jove", "youtube", "", "m", "Танки, олдскул и огромная аудитория.", "Я тут дольше, чем ваши новые праймы."),
  P("maddyson", "Мэддисон", "Maddyson", "youtube", "", "m", "Стримы, характер и свой культ.", "Я не удобный. Я настоящий."),
  P("khovansky", "Хованский", "Khovansky", "youtube", "", "m", "Рэп-баттлы, шоу и громкий YouTube.", "Если зал орёт — значит, я попал."),
  P("yulik", "Юлик", "Yulik", "youtube", "", "m", "Летсплеи и свой тёплый олдскул.", "Ещё одна серия, и точно спать."),
  P("dk", "Даня Кашин", "DK", "youtube", "", "m", "Музыка, стримы и свой большой чат.", "Трек зашёл — сезон тоже."),
  P("stas", "Стас Ай Как Просто", "stas", "youtube", "", "m", "Разборы, которые смотрит весь YouTube.", "Сначала факт, потом корона."),
  P("pozzi", "Поззи", "Pozzi", "youtube", "", "m", "Новости игр и свой YouTube-вайб.", "Если новость громкая, я уже в эфире."),
  P("gerand", "Геранд", "Gerand", "youtube", "", "m", "Мультики, танки и детский YouTube.", "Если смешно детям, значит залетело."),
  P("fixeye", "Фиксай", "FixEye", "youtube", "", "m", "Minecraft, летсплеи и огромная аудитория.", "Сервер жив, пока я в кадре."),
  P("winderton", "Виндертон", "Winderton", "youtube", "", "m", "Истории, разборы и свой YouTube.", "Сначала сюжет, потом статуэтка."),
  P("plus100500", "+100500", "plus100500", "youtube", "", "m", "Обзоры роликов, которые знает вся страна.", "Если ролик дикий, я его уже разобрал."),
  P("badcomedian", "BadComedian", "BadComedian", "youtube", "", "m", "Обзоры кино, которые смотрит весь YouTube.", "Сначала разнос, потом аплодисменты."),
  P("kokoshka", "Андрей Кокошка", "Kokoshka", "show", "", "m", "Влог Сквад, шоу и свой YouTube-движ.", "Если влог живой, зал уже наш."),
  P("karina", "Карина", "Karina", "queens", "", "f", "Стримы, характер и свой большой чат.", "Корона любит тех, кто не молчит."),
  P("derzko", "Дерзко", "Derzko", "irl", "", "m", "IRL, шоу и свой узнаваемый вайб.", "Если дерзко — значит, это я."),
  P("rozetked", "Rozetked", "Rozetked", "youtube", "", "m", "Технообзоры, которые смотрит весь YouTube.", "Распаковка тоже может быть шоу."),
  P("droider", "Droider", "Droider", "youtube", "", "m", "Гаджеты, обзоры и свой техно-прайм.", "Сначала тест, потом голос зала."),
  P("thebrain", "TheBrainDit", "TheBrainDit", "youtube", "", "m", "Научпоп и ролики, которые досматривают.", "Вопрос важнее хайпа. Но хайп тоже мой."),
  P("chuck", "Chuck Review", "ChuckReview", "youtube", "", "m", "Обзоры, юмор и свой YouTube.", "Если смешно и честно — ролик мой."),
  P("wang", "Ванг", "Wang", "show", "", "m", "Влоги, монтаж и свой движ.", "Кадр готов. Осталось забрать зал."),
];

// unique by id, NikNegrey stays first
SLAY.PEOPLE = SLAY.PEOPLE.filter((p, i, arr) => arr.findIndex((x) => x.id === p.id) === i);
SLAY.PLAYABLE_IDS = SLAY.PEOPLE.map((p) => p.id);

SLAY.SQUAD_ENTRIES = [
  { id: "sq-hazyaeva", name: "ХАЗЯЕВА", captain: "koresh", members: ["koresh","paradeevich","frametamer","exile","kuertov","gorilla"], votes: 196400 },
  { id: "sq-freak", name: "FREAK SQUAD", captain: "evelone", members: ["evelone","buster","strogo"], votes: 184200 },
  { id: "sq-freakland", name: "FREAKLAND", captain: "opka", members: ["opka","kussia","guac"], votes: 161800 },
  { id: "sq-queens", name: "КОРОЛЕВЫ ЭФИРА", captain: "gensyxa", members: ["gensyxa","morphe","tenderlybae","dilara"], votes: 149500 },
  { id: "sq-irl", name: "IRL ЛЕГЕНДЫ", captain: "steel", members: ["steel","zubarev","litvin","anar","leva"], votes: 138700 },
  { id: "sq-show", name: "ШОУ-ЦЕХ", captain: "satir", members: ["satir","ragovsky","mazel","mellsher"], votes: 142300 },
  { id: "sq-youtube", name: "YOUTUBE ГИГАНТЫ", captain: "a4", members: ["a4","kuplinov","brian","eeoneguy","edison","utopia","usachev","coffi"], votes: 151900 },
  { id: "sq-cs", name: "CS-СЦЕНА", captain: "strogo", members: ["strogo","shadowkek","sky","chopper","evelone"], votes: 128400 },
  { id: "sq-night", name: "НОЧНОЙ ДОЗОР", captain: "drake", members: ["drake","zubarev","mafanya","dread"], votes: 117400 },
  { id: "sq-host", name: "ШТАБ NIKNEGREY", captain: "niknegrey", members: ["niknegrey","satir","buster"], votes: 121600 }
];

SLAY.DUOS = [
  { id: "duo-koresh", a: "koresh", b: "paradeevich", label: "Кореш × Парадеевич", votes: 172000 },
  { id: "duo-rag", a: "ragovsky", b: "satir", label: "Раговский × Сатир", votes: 158500 },
  { id: "duo-exile", a: "exile", b: "frametamer", label: "Эксайл × Фрейм Теймер", votes: 151200 },
  { id: "duo-evelone", a: "evelone", b: "strogo", label: "Эвелон × Строго", votes: 146800 },
  { id: "duo-5opka", a: "opka", b: "mellsher", label: "Пятёрка × Мелшер", votes: 149700 },
  { id: "duo-buster", a: "buster", b: "gensyxa", label: "Бустер × Генсуха", votes: 141400 },
  { id: "duo-danger", a: "dangerlyoha", b: "sasavot", label: "Денжер Лёха × Сасавот", votes: 154300 },
  { id: "duo-irl", a: "steel", b: "anar", label: "Стил × Анар", votes: 137600 },
  { id: "duo-a4", a: "a4", b: "litvin", label: "Влад А4 × Литвин", votes: 134900 },
  { id: "duo-host", a: "niknegrey", b: "satir", label: "NikNegrey × Сатир", votes: 143100 }
];

SLAY.MEMES = [
  { id: "meme-42", person: "opka", quote: "42, братуха", votes: 198000 },
  { id: "meme-nik", person: "niknegrey", quote: "Конверты ещё тёплые", votes: 171200 },
  { id: "meme-buster", person: "buster", quote: "Полковник, на сцену", votes: 157600 },
  { id: "meme-exile", person: "exile", quote: "Хазяева приехали", votes: 149400 },
  { id: "meme-satir", person: "satir", quote: "Сатир сломал ПК — и это контент", votes: 164100 },
  { id: "meme-rag", person: "ragovsky", quote: "Кондиции на всю гримёрку", votes: 152800 },
  { id: "meme-danger", person: "dangerlyoha", quote: "Тихо зашёл — громко забрал", votes: 168900 },
  { id: "meme-zolo", person: "ivanzolo", quote: "Я не странный, я в образе", votes: 146700 },
  { id: "meme-drake", person: "drake", quote: "Ещё пять минуточек, и спать", votes: 131700 },
  { id: "meme-guac", person: "guac", quote: "52 тоже в деле", votes: 128300 }
];

SLAY.TRACKS = [
  { id: "tr-kond", person: "ragovsky", title: "Кондиции", votes: 188000 },
  { id: "tr-xxl", person: "opka", title: "5opka & MellSher — XXL", votes: 176400 },
  { id: "tr-gift", person: "akuliych", title: "Подарок", votes: 151200 },
  { id: "tr-42", person: "opka", title: "42", votes: 162800 },
  { id: "tr-buster", person: "buster", title: "Пох", votes: 147500 },
  { id: "tr-mazel", person: "mazel", title: "Ночной прайм", votes: 139400 },
  { id: "tr-exile", person: "exile", title: "YouTube-саундтрек сезона", votes: 133100 },
  { id: "tr-dilara", person: "dilara", title: "Altyn", votes: 128600 },
  { id: "tr-a4", person: "a4", title: "Челлендж-гимн", votes: 121900 },
  { id: "tr-nik", person: "niknegrey", title: "Гимн SLAY KING", votes: 155700 }
];

function nom(id, title, group, blurb, ids, base) {
  return { id, title, group, blurb, type: "person", nominees: ids.map((pid, i) => ({ id: pid, votes: base[i] })) };
}
const V = [192400,186100,179800,171200,164500,158900,154200,149700,141300,136800];

SLAY.NOMINATIONS = [
  nom("king", "SLAY KING ГОДА", "main", "Главная статуэтка сезона.", ["dangerlyoha","sasavot","buster","evelone","bratishkin","exile","strogo","opka","niknegrey","deepins"], V),
  nom("queen", "КОРОЛЕВА СТРИМА", "main", "SLAY QUEEN: корона, характер и чат.", ["morphe","gensyxa","tenderlybae","dilara","byowl","korya","akuliych","alina","yuuechka","gaechka"], V),
  { id: "squad", title: "ЛУЧШИЙ СКВАД ГОДА", group: "squad", type: "squad", blurb: "Банда, которая тащит весь сезон.", nominees: SLAY.SQUAD_ENTRIES.map((s) => ({ id: s.id, votes: s.votes })) },
  nom("break", "ПРОРЫВ / ОТКРЫТИЕ ГОДА", "main", "Кто ворвался так, что старый топ обернулся.", ["leva","anar","dangerlyoha","ragovsky","n3ko","drake","gorilla","ivanzolo","kuertov","t2x2"], V),
  nom("shoes", "МАСТЕР ПЕРЕОБУВАНИЯ ГОДА", "meme", "Вчера враг, сегодня бро.", ["buster","mafanya","kussia","satir","evelone","exile","opka","melstroy","ragovsky","frametamer"], V),
  nom("tilt", "ГЛАВНЫЙ ПО ТИЛЬТУ", "meme", "Самое эпичное сгорание сезона.", ["strogo","rostik","silver","kussia","buster","evelone","mafanya","stray","zubarev","dread"], V),
  nom("irl", "КОРОЛЬ IRL-КОНТЕНТА", "main", "Улица, город и эфир без паузы.", ["leva","anar","steel","zubarev","litvin","paradeevich","ravshan","gubinho","lixxx","exile"], V),
  { id: "duo", title: "ЛУЧШИЙ ДУЭТ / ХИМИЯ ГОДА", group: "squad", type: "duo", blurb: "Когда двое в кадре сильнее соло.", nominees: SLAY.DUOS.map((d) => ({ id: d.id, votes: d.votes })) },
  nom("charisma", "ХАРИЗМА 100 УРОВНЯ", "main", "Даже в АФК чат пишет: вернись.", ["sasavot","dangerlyoha","buster","gensyxa","niknegrey","satir","exile","bratishkin","ragovsky","drake"], V),
  nom("flex", "ФЛЕКС И БЕЗУМНЫЙ БЮДЖЕТ", "meme", "Челленджи, тачки и ценники.", ["a4","litvin","exile","leva","buster","evelone","melstroy","paradeevich","zubarev","ragovsky"], V),
  nom("clips", "ЦАРЬ КЛИПОВ", "meme", "Один момент — и весь интернет орёт.", ["n3ko","opka","ivanzolo","kussia","satir","mafanya","t2x2","drake","buster","brian"], V),
  nom("agent", "СЕКРЕТНЫЙ АГЕНТ", "meme", "Король инсайдов и сливов.", ["satir","niknegrey","mafanya","buster","evelone","kussia","ragovsky","exile","opka","frametamer"], V),
  nom("cyber", "КИБЕРКОТЛЕТА ВНЕ ИГР", "main", "Шоу-матчи и челленджи.", ["strogo","dangerlyoha","evelone","shadowkek","sky","chopper","rostik","buster","a4","recrent"], V),
  nom("sleep", "ЗОЛОТАЯ КНОПКА «ПОРА СПАТЬ»", "meme", "Мастер марафонов.", ["drake","deepins","zubarev","bratishkin","sasavot","dread","recrent","mafanya","strogo","kuplinov"], V),
  nom("ded", "ПОЧЁТНЫЙ ДЕД", "main", "Легенда олдскула.", ["bratishkin","jesus","kuplinov","eeoneguy","jove","maddyson","plus100500","silver","stray","wylsa"], V),
  { id: "meme", title: "ЛУЧШИЙ МЕМ ИЛИ ЦИТАТА ГОДА", group: "meme", type: "meme", blurb: "Фраза, которую чат повторял весь сезон.", nominees: SLAY.MEMES.map((m) => ({ id: m.id, votes: m.votes })) },
  { id: "track", title: "ТРЕК ГОДА", group: "show", type: "track", blurb: "Песня, которую орал весь чат.", nominees: SLAY.TRACKS.map((t) => ({ id: t.id, votes: t.votes })) },
  nom("youtube", "ЮТУБЕР ГОДА", "main", "Кого смотрели не только на Twitch.", ["exile","a4","litvin","maslennikov","kuplinov","ragovsky","utopia","usachev","dangerlyoha","niknegrey"], V),
  nom("chat", "ЛУЧШИЙ JUST CHATTING", "main", "Разговор, ради которого не закрывают вкладку.", ["sasavot","dangerlyoha","bratishkin","deepins","gensyxa","drake","mazel","koresh","niknegrey","t2x2"], V),
  nom("cs", "ЛУЧШИЙ CS-СТРИМЕР", "main", "Клатчи, FACEIT и шоу-матчи.", ["strogo","shadowkek","evelone","sky","chopper","buster","lixxx","recrent","dangerlyoha","deepins"], V),
  nom("dota", "ЛУЧШИЙ ДОТА-СТРИМЕР", "main", "Фонтан, тильт и корона мида.", ["rostik","silver","stray","recrent","sasavot","dread","mazel","jesus","niknegrey","bratishkin"], V),
  nom("mc", "MINECRAFT-СТРИМЕР ГОДА", "main", "Сервера, хардкор и детский прайм.", ["opka","edison","helix","guac","drake","kuplinov","brian","t2x2","n3ko","recrent"], V),
  nom("collab", "КОЛЛАБ ГОДА", "squad", "Совместный эфир, который разнёс сезон.", ["ravshan","exile","frametamer","ragovsky","satir","opka","mellsher","buster","koresh","niknegrey"], V),
  nom("style", "СТИЛЬ ГОДА", "meme", "Образ, который копировал весь чат.", ["gensyxa","morphe","dilara","alina","byowl","ivanzolo","paradeevich","niknegrey","anar","korya"], V),
  nom("fail", "ЗАВОЗ / ФЕЙЛ ГОДА", "meme", "Момент, после которого чат не мог успокоиться.", ["satir","lixxx","buster","mafanya","opka","ivanzolo","ragovsky","zubarev","melstroy","niknegrey"], V),
  nom("audience", "АУДИТОРИЯ ГОДА", "main", "Чей чат был отдельной силой.", ["opka","deepins","a4","bratishkin","dangerlyoha","kuplinov","edison","buster","sasavot","niknegrey"], V),
  nom("host", "ЛУЧШИЙ ВЕДУЩИЙ", "show", "Кто держал сцену, а не только микрофон.", ["niknegrey","satir","buster","ragovsky","exile","evelone","mazel","jesus","brian","koresh"], V),
  nom("minecraftshow", "ШОУ ГОДА", "show", "Формат, который хотелось смотреть целиком.", ["ragovsky","exile","a4","evelone","niknegrey","satir","leva","buster","frametamer","litvin"], V),
  nom("letsplay", "ЛЕТСПЛЕЙ ГОДА", "main", "Игра, комментарий и марафон, который не закрывают.", ["kuplinov","helix","coffi","marmok","fixeye","edison","yulik","dread","jesus","t2x2"], V),
  nom("review", "ОБЗОР / НАУЧПОП ГОДА", "show", "Ролик, после которого хочется досмотреть до титров.", ["utopia","wylsa","oblomoff","badcomedian","stas","thebrain","nix","justns","chuck","niknegrey"], V),
  nom("donat", "КОРОЛЬ ДОНАТОВ", "main", "Кто собрал самый громкий донат-движ сезона.", ["buster","zubarev","opka","deepins","bratishkin","sasavot","drake","mafanya","evelone","niknegrey"], V),
  nom("drama", "ГЛАВНАЯ ДРАМА / БИФ", "meme", "Ссора, после которой чат не спал до утра.", ["satir","mafanya","buster","kussia","melstroy","ragovsky","evelone","exile","niknegrey","lixxx"], V),
  nom("tiktokopen", "ОТКРЫТИЕ TIKTOK", "main", "Кто выстрелил из коротких роликов в большой сезон.", ["n3ko","ivanzolo","dilara","t2x2","anar","kuertov","gorilla","niknegrey","brian","leva"], V),
  nom("loyal", "САМЫЙ ВЕРНЫЙ СКВАДУ", "squad", "Кто не сливал своих даже в самый громкий хайп.", ["koresh","evelone","frametamer","opka","gensyxa","exile","buster","paradeevich","niknegrey","strogo"], V),
  nom("nerves", "ЖЕЛЕЗНЫЕ НЕРВЫ", "main", "Анти-тильт: холодная голова, когда чат уже орёт.", ["strogo","sky","chopper","sasavot","deepins","recrent","shadowkek","niknegrey","jesus","bratishkin"], V),
  nom("podcast", "КОРОЛЬ ПОДКАСТОВ", "show", "Разговор, который дослушивают до конца.", ["satir","usachev","wylsa","jesus","khovansky","maddyson","niknegrey","ragovsky","utopia","badcomedian"], V)
];

SLAY.ACHIEVEMENTS = [
  { id: "first-vote", name: "Первый бюллетень", desc: "Отдал первый голос на премии." },
  { id: "all-votes", name: "Полный вердикт", desc: "Проголосовал во всех номинациях." },
  { id: "squad-loyal", name: "Свой за своих", desc: "Пять раз поддержал родной сквад." },
  { id: "traitor", name: "Слив в чат", desc: "Проголосовал против своего сквада." },
  { id: "boost", name: "Премиум-судья", desc: "Включил буст x2 за хайп." },
  { id: "duel5", name: "Дуэлянт", desc: "Выиграл 5 дуэлей." },
  { id: "dilemma", name: "Серая карма", desc: "Принял закулисную сделку." },
  { id: "clean", name: "Чистый вердикт", desc: "Отказался от грязного хайпа." },
  { id: "ceremony", name: "Конверт вскрыт", desc: "Дошёл до финальной церемонии." },
  { id: "kingmaker", name: "Кингмейкер", desc: "Твой голос совпал с победителем SLAY KING." },
  { id: "photo", name: "Свой кадр", desc: "Загрузил своё фото или заменил портрет." },
  { id: "hype10k", name: "Хайп 10K", desc: "Накопил 10 000 очков хайпа." },
  { id: "social", name: "Медийщик", desc: "Выполнил 5 заданий студии." },
  { id: "npc", name: "Продюсер", desc: "Создал своего фонового персонажа." },
  { id: "top50", name: "Покоритель ТОП-50", desc: "Поднялся в топ-50 каталога СНГ." },
  { id: "battle-master", name: "Мастер баттлов", desc: "Закрыл турнирную сетку." },
  { id: "million", name: "С нуля до миллиона", desc: "Набрал миллион подписчиков своим героем." },
  { id: "undefeated", name: "Без единого поражения", desc: "Выиграл 5 дуэлей подряд." },
  { id: "live-king", name: "Живой эфир", desc: "Пережил 10 live-тиков рейтинга." },
  { id: "energy-hero", name: "Энерджайзер", desc: "Закрыл 5 карьерных действий." },
  { id: "editor", name: "Редактор состава", desc: "Изменил карточку блогера." },
  { id: "sim-run", name: "Симулятор сезона", desc: "Запустил церемонию без полного голосования." }
];

SLAY.DILEMMAS = [
  { id: "bribe-shoes", title: "Конверт под столом", text: "Конкурент шепчет: «Пять тысяч хайпа, если голос уйдёт не туда». Согласишься?", yes: "Взять хайп", no: "Послать красиво", yesEffect: { hype: 5000, hate: 12, karma: -15, loyalty: -8 }, noEffect: { hype: 400, hate: -4, karma: 10, loyalty: 4 } },
  { id: "leak", title: "Слив в Telegram", text: "Инсайдер предлагает слить черновик жюри.", yes: "Слить", no: "Молчать", yesEffect: { hype: 1800, hate: 16, karma: -12, loyalty: -3 }, noEffect: { hype: 200, hate: -2, karma: 8, loyalty: 2 } },
  { id: "squad-pressure", title: "Сквад на проводе", text: "Твои пишут: «Если не отдашь голос капитану, чат тебя съест».", yes: "Ок, я свой", no: "Голосую как хочу", yesEffect: { hype: 600, hate: 3, karma: 0, loyalty: 12 }, noEffect: { hype: 300, hate: 10, karma: 6, loyalty: -14 } },
  { id: "peace", title: "Перемирие в гримёрке", text: "Два сквада просят тебя стать миротворцем.", yes: "Мирить", no: "Пусть горят", yesEffect: { hype: -200, hate: -14, karma: 12, loyalty: 6 }, noEffect: { hype: 900, hate: 11, karma: -6, loyalty: -2 } }
];

SLAY.DUEL_SITUATIONS = [
  "Кто жёстче затащит финальный шоу-матч?",
  "Кто смешнее вывезет провальный IRL?",
  "Кто лучше держит чат в 4 утра?",
  "Кого ты позовёшь вести церемонию?",
  "Кто опаснее в голосовании жюри?",
  "Кто сделает клип, который разлетится за ночь?",
  "Кто не сломается под хейтом?",
  "Кто выглядит как главный герой сезона?",
  "Кто честнее ответит на неудобный вопрос в подкасте?",
  "Кто сильнее затащит донат-стрим?",
  "Кто лучше смонтирует эдит за одну ночь?",
  "Кто спокойнее выдержит тильт на глазах у чата?",
  "Кого сквад реально не сдаст?",
  "Кто громче запустит новый тренд в TikTok?",
  "Кто увереннее выйдет на баттл без подготовки?",
  "Кто лучше проведёт интервью с хейтером?",
  "Кто сделает коллаб, о котором будут говорить неделю?",
  "Кто дольше удержит зрителя без крика?",
  "Кто быстрее превратит слив в хайп?",
  "Кто достоин отдельной статуэтки после этой серии?"
];

SLAY.FEED_IDLE = [
  "Инсайд: за кулисами поспорили, кто заберёт SLAY KING.",
  "NikNegrey проверяет конверты. Один уже слишком тёплый.",
  "Денжер Лёха делает вид, что ему всё равно. Ему не всё равно.",
  "Раговский и Сатир закрылись в гримёрке. Оттуда слишком смешно.",
  "Хазяева требуют отдельный вход на красную дорожку.",
  "Чат королев уже рисует корону.",
  "YouTube-гиганты спорят, чей ролик длиннее.",
  "Буст x2 сегодня разлетается быстрее клипов."
];

SLAY.STAGE_QUOTES = {
  king: "Корона тяжёлая, но чат держит её вместе со мной.",
  queen: "Это не просто титул. Это сезон, который я не отдам.",
  track: "Этот трек орал весь зал. Теперь он на полке.",
  host: "Сцену держат не софиты. Сцену держит голос.",
  youtube: "Меня смотрели не только в прямом эфире."
};

SLAY.TASKS = [
  { id: "clip", name: "Выложить клип", desc: "Короткий ролик для TikTok.", energy: 18, hype: 220, tt: 180, yt: 20, tg: 10 },
  { id: "live", name: "Зайти в эфир", desc: "Час стрима, пока зал ждёт конверты.", energy: 24, hype: 280, tt: 40, yt: 30, tg: 90 },
  { id: "vlog", name: "Снять влог", desc: "Большой ролик на YouTube.", energy: 30, hype: 340, tt: 50, yt: 260, tg: 40 },
  { id: "tg", name: "Прогреть Telegram", desc: "Пост, от которого чат просыпается.", energy: 12, hype: 140, tt: 10, yt: 10, tg: 160 },
  { id: "hate", name: "Ответить хейтерам", desc: "Спокойно или жёстко — решать тебе.", energy: 16, hype: 120, tt: 30, yt: 10, tg: 40, hate: -6 },
  { id: "collab", name: "Позвать на коллаб", desc: "Фоновый персонаж или звезда из каталога.", energy: 22, hype: 300, tt: 70, yt: 80, tg: 50 }
];
