// Susejing Gallery v0.9.4
// Galeria multi-fuente Safe/18+ + Packs de temas Susejing
// Compact rebuild from proven 0.6.9 architecture

const SOURCES = {
  safe: [
    { id: "safebooru", name: "Safebooru" },
    { id: "konachan_safe", name: "Konachan (safe)" },
    { id: "wallhaven_sfw", name: "Wallhaven" },
    { id: "anime_pictures", name: "Anime-Pictures" },
  ],
  nsfw: [
    { id: "yandere", name: "Yande.re" },
    { id: "konachan_r18", name: "Konachan (r18)" },
    { id: "danbooru", name: "Danbooru" },
    { id: "gelbooru", name: "Gelbooru" },
    { id: "rule34", name: "Rule34" },
  ],
};

const TAG_ALIASES = {
  galgames: "game_cg",
  galgame: "game_cg",
  "visual novel": "visual_novel",
  vn: "visual_novel",
  cg: "game_cg",
  wallpaper: "wallpaper",
  paisaje: "landscape",
  noche: "night",
  ciudad: "cityscape",
};

const THEME_PACKS = [
  { repo: "Susejing/Susejing-Themes", id: "susejing-themes", name: "Susejing Themes", count: 4, blurb: "Noche, Sakura, Cian, Ascua", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-BG", id: "susejing-themes-bg", name: "Susejing Fondos", count: 8, blurb: "Ninja, NTE, Campo Dorado...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-DAL", id: "susejing-themes-dal", name: "Susejing DAL", count: 8, blurb: "Kurumi, Miku, Majikoi", hasScreen: true },
  { repo: "Susejing/Susejing-Theme", id: "theme-susejlegend", name: "SusejLegend", count: 1, blurb: "Tema oficial", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-Sakura", id: "susejing-themes-sakura", name: "Sakura no Uta 1", count: 8, blurb: "Maids, luna, cerezos", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-Sakura-2", id: "susejing-themes-sakura-2", name: "Sakura no Uta 2", count: 8, blurb: "Noche, paraguas, mural", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-ZZZ", id: "susejing-themes-zzz", name: "ZZZ Parte 1", count: 8, blurb: "Jane, Nicole, Miyabi...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-ZZZ-2", id: "susejing-themes-zzz-2", name: "ZZZ Parte 2", count: 8, blurb: "Belle, Bangboo...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-ZZZ-3", id: "susejing-themes-zzz-3", name: "ZZZ Parte 3", count: 8, blurb: "Ellen Maid, Halloween...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-ZZZ-4", id: "susejing-themes-zzz-4", name: "ZZZ Parte 4", count: 8, blurb: "Anby, Pink Room...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-ZZZ-5", id: "susejing-themes-zzz-5", name: "ZZZ Parte 5", count: 8, blurb: "Arcade, Movie Night...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part1", id: "susejing-nte-part1", name: "NTE Part 1", count: 8, blurb: "Crimson, Tomato, Scarlet...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part2", id: "susejing-nte-part2", name: "NTE Part 2", count: 8, blurb: "Deep Crimson, Scarlet Pulse...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part3", id: "susejing-nte-part3", name: "NTE Part 3", count: 8, blurb: "Azure, Lilac, Lavender...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part4", id: "susejing-nte-part4", name: "NTE Part 4", count: 8, blurb: "Mint, Navy, Soft Coral...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part5", id: "susejing-nte-part5", name: "NTE Part 5", count: 8, blurb: "NTE 033-040", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part6", id: "susejing-nte-part6", name: "NTE Part 6", count: 8, blurb: "NTE 041-048", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part7", id: "susejing-nte-part7", name: "NTE Part 7", count: 5, blurb: "NTE 049-053", hasScreen: true },
];

const LIMIT = 36;
const FAV_KEY = "favorites";
const HIST_KEY = "history";
const MAX_FAV = 120;
const MAX_HIST = 60;

function sectionOf(state) {
  return state.section === "nsfw" ? "nsfw" : "safe";
}

function sourceOf(state) {
  var section = sectionOf(state);
  var list = SOURCES[section];
  var id = state.sourceId || list[0].id;
  return list.find(function (s) { return s.id === id; }) || list[0];
}

function postKey(p) {
  return (p.sourceId || "") + ":" + p.id;
}

function nsfwAllowed() {
  try {
    if (typeof kino.config === "object" && typeof kino.config.get === "function") {
      return kino.config.get("allowNsfw") === true;
    }
  } catch (_) {}
  return false;
}

function normalizeQuery(q) {
  var t = String(q || "").trim().replace(/\s+/g, " ");
  if (!t) return "";
  var lower = t.toLowerCase();
  if (TAG_ALIASES[lower]) return TAG_ALIASES[lower];
  return lower.split(" ").map(function (tok) {
    return TAG_ALIASES[tok] || tok;
  }).join(" ").trim();
}

function encodeTags(tags) {
  var raw = String(tags || "").trim();
  if (!raw) return "";
  return raw.split(/\s+/).filter(Boolean).map(function (tok) {
    return encodeURIComponent(tok);
  }).join("+");
}

function apiCred(sourceId) {
  try {
    if (typeof kino.config !== "object" || typeof kino.config.get !== "function") return "";
    if (sourceId === "gelbooru") {
      var gk = kino.config.get("gelbooruApiKey");
      var gu = kino.config.get("gelbooruUserId");
      if (gk && gu) return "&api_key=" + encodeURIComponent(String(gk)) + "&user_id=" + encodeURIComponent(String(gu));
    }
    if (sourceId === "rule34") {
      var rk = kino.config.get("rule34ApiKey");
      var ru = kino.config.get("rule34UserId");
      if (rk && ru) return "&api_key=" + encodeURIComponent(String(rk)) + "&user_id=" + encodeURIComponent(String(ru));
    }
  } catch (_) {}
  return "";
}

function buildUrl(sourceId, tags, page) {
  var t = encodeTags(tags);
  var p = Math.max(0, page | 0);
  switch (sourceId) {
    case "safebooru":
      return "https://safebooru.org/index.php?page=dapi&s=post&q=index&json=1&limit=" + LIMIT + "&pid=" + p + "&tags=" + (t || encodeURIComponent("rating:safe"));
    case "konachan_safe":
      return "https://konachan.net/post.json?limit=" + LIMIT + "&page=" + (p + 1) + "&tags=" + (t ? t + "+" + encodeURIComponent("rating:s") : encodeURIComponent("rating:s"));
    case "konachan_r18":
      return "https://konachan.com/post.json?limit=" + LIMIT + "&page=" + (p + 1) + "&tags=" + (t || "");
    case "yandere":
      return "https://yande.re/post.json?limit=" + LIMIT + "&page=" + (p + 1) + "&tags=" + (t || "");
    case "danbooru":
      return "https://danbooru.donmai.us/posts.json?limit=" + LIMIT + "&page=" + (p + 1) + "&tags=" + (t || "");
    case "gelbooru":
      return "https://gelbooru.com/index.php?page=dapi&s=post&q=index&json=1&limit=" + LIMIT + "&pid=" + p + "&tags=" + (t || "") + apiCred("gelbooru");
    case "wallhaven_sfw":
      return "https://wallhaven.cc/api/v1/search?q=" + encodeURIComponent(t || "") + "&purity=100&categories=111&page=" + (p + 1) + "&per_page=" + Math.min(LIMIT, 24);
    case "anime_pictures":
      return "https://api.anime-pictures.net/api/v3/posts?page=" + p + "&order_by=date&ldate=0" + (t ? "&search_tag=" + encodeURIComponent(t.replace(/\+/g, " ")) : "");
    case "rule34":
      return "https://api.rule34.xxx/index.php?page=dapi&s=post&q=index&json=1&limit=" + LIMIT + "&pid=" + p + "&tags=" + (t || "") + apiCred("rule34");
    default:
      return null;
  }
}
