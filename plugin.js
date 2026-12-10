// Susejing Gallery 2.0.0 «LA TIENDA DE CREADORES»
// Galeria multi-fuente Safe/18+ + TIENDA de packs: portada real de cada
// tema (el fondo webp del pack, leído del manifiesto en GitHub), vista
// de pack con flechitas siguiente/atrás por tema, paleta de colores del
// tema y accesos directos a Aplicar tema / Instalar pack.
//
// v2.0.0: la tienda se organiza POR CREADOR (creators.json vivo en el
// repo, con plan fijo de respaldo si la red falla) y cualquier imagen
// se convierte en tema de Kino al toque con go.applyImageTheme
// (apiVersion 33): botón «Usar como tema» en el detalle de imagen y en
// la vista de cada tema de pack, con la paleta real del manifiesto.
//
// v2.1.1: icono image→visibility (Explorar desaparecía de la barra), args dentro de la acción, tema usa muestra si la original no cabe en 10 MB, Cargar mas que no borra la parrilla.
// v2.1.0: sección «Creadores» junto a 18+ en Explorar (atajo a la tienda).
// v1.3.0: catálogo consolidado + despensa vencida que sirve al instante.
// v0.9.7: Galeria multi-fuente Safe/18+ + Packs de temas Susejing

const VERSION = "2.1.1";
const RAW_BASE = "https://raw.githubusercontent.com/";
const CAT_KEY = "packCatalog";
const CAT_TTL = 6 * 3600 * 1000; // 6 horas de catálogo fresco
const CREAD_KEY = "creators";
const CREAD_TTL = 6 * 3600 * 1000; // 6 horas de creadores frescos

// EL PLANO FIJO: si creators.json no llega (sin internet, repo caído),
// la tienda SE AGRUPA IGUAL con este respaldo. Mismos creadores, mismo
// orden; la versión viva del repo solo añade o reordena por encima.
const CREADORES_FIJOS = [
  { id: "susejlegend", nombre: "SusejLegend", packs: ["Susejing/Susejing-Theme", "Susejing/Susejing-Themes", "Susejing/Susejing-Themes-BG", "Susejing/Susejing-Themes-DAL"] },
  { id: "sakura", nombre: "Sakura no Uta", packs: ["Susejing/Susejing-Themes-Sakura", "Susejing/Susejing-Themes-Sakura-2"] },
  { id: "zzz", nombre: "Zenless Zone Zero", packs: ["Susejing/Susejing-Themes-ZZZ", "Susejing/Susejing-Themes-ZZZ-2", "Susejing/Susejing-Themes-ZZZ-3", "Susejing/Susejing-Themes-ZZZ-4", "Susejing/Susejing-Themes-ZZZ-5"] },
  { id: "nte", nombre: "NTE Clean", packs: ["Susejing/Susejing-Themes-NTE-Part1", "Susejing/Susejing-Themes-NTE-Part2", "Susejing/Susejing-Themes-NTE-Part3", "Susejing/Susejing-Themes-NTE-Part4", "Susejing/Susejing-Themes-NTE-Part5", "Susejing/Susejing-Themes-NTE-Part6", "Susejing/Susejing-Themes-NTE-Part7"] },
  { id: "kurumi", nombre: "Kurumi", packs: ["Susejing/Susejing-Themes-Kurumi", "Susejing/Susejing-Themes-Kurumi-2", "Susejing/Susejing-Themes-Kurumi-3"] },
];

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
  { repo: "Susejing/Susejing-Themes-NTE-Part1", id: "susejing-nte-part1", name: "NTE Parte 1", count: 8, blurb: "Crimson City, Tomato, Scarlet...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part2", id: "susejing-nte-part2", name: "NTE Parte 2", count: 8, blurb: "Deep Crimson, Scarlet Pulse...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part3", id: "susejing-nte-part3", name: "NTE Parte 3", count: 8, blurb: "Azure, Lilac, Lavender...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part4", id: "susejing-nte-part4", name: "NTE Parte 4", count: 8, blurb: "Mint, Navy, Soft Coral...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part5", id: "susejing-nte-part5", name: "NTE Parte 5", count: 8, blurb: "NTE 033-040", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part6", id: "susejing-nte-part6", name: "NTE Parte 6", count: 8, blurb: "NTE 041-048", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-NTE-Part7", id: "susejing-nte-part7", name: "NTE Parte 7", count: 5, blurb: "NTE 049-053", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-Kurumi", id: "susejing-kurumi-1", name: "Kurumi Parte 1", count: 8, blurb: "Classic Night, Moonlight, Zafkiel...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-Kurumi-2", id: "susejing-kurumi-2", name: "Kurumi Parte 2", count: 8, blurb: "Intimate, Origami, School Duo...", hasScreen: true },
  { repo: "Susejing/Susejing-Themes-Kurumi-3", id: "susejing-kurumi-3", name: "Kurumi Parte 3", count: 6, blurb: "Dual Pistols, Red Back...", hasScreen: true },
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

function normalizePosts(sourceId, data) {
  if (!data) return [];
  if (sourceId === "gelbooru" && data && !Array.isArray(data) && Array.isArray(data.post)) data = data.post;
  if (sourceId === "rule34" && data && !Array.isArray(data) && Array.isArray(data.post)) data = data.post;
  if (sourceId === "wallhaven_sfw" && data && Array.isArray(data.data)) {
    return data.data.map(function (p) {
      return {
        id: String(p.id),
        preview: (p.thumbs && (p.thumbs.small || p.thumbs.original)) || p.path,
        sample: (p.thumbs && p.thumbs.large) || p.path,
        file: p.path,
        tags: Array.isArray(p.tags) ? p.tags.map(function (x) { return x.name; }).join(" ") : "",
        width: p.dimension_x || null,
        height: p.dimension_y || null,
        sourceId: sourceId,
      };
    });
  }
  if (sourceId === "anime_pictures" && data && Array.isArray(data.posts)) {
    return data.posts.map(function (p) {
      var file = p.file_url || "";
      var sample = p.sample_url || file;
      var preview = p.small_preview || p.big_preview || sample;
      return {
        id: String(p.id),
        preview: preview,
        sample: sample,
        file: file,
        tags: Array.isArray(p.tags) ? p.tags.map(function (x) { return x.tag || x; }).join(" ") : "",
        width: p.width || null,
        height: p.height || null,
        sourceId: sourceId,
      };
    }).filter(function (p) { return p.file || p.sample || p.preview; });
  }
  if (!Array.isArray(data)) return [];
  return data.map(function (p) {
    var preview = p.preview_url || p.preview_file_url || p.sample_url || p.large_file_url || p.file_url || "";
    var sample = p.sample_url || p.large_file_url || p.file_url || preview;
    var file = p.file_url || p.large_file_url || sample;
    if (!file && p.directory && p.image) {
      var base = sourceId === "safebooru" ? "https://safebooru.org/images" : "https://gelbooru.com/images";
      file = base + "/" + p.directory + "/" + p.image;
      sample = file;
      preview = p.preview_url || file;
    }
    if (sourceId === "danbooru") {
      preview = p.preview_file_url || preview;
      sample = p.large_file_url || sample;
      file = p.file_url || file;
    }
    if (!preview && !sample && !file) return null;
    return {
      id: String(p.id != null ? p.id : p.md5 || Math.random()),
      preview: preview || sample || file,
      sample: sample || file || preview,
      file: file || sample || preview,
      tags: String(p.tags || p.tag_string || ""),
      width: p.width || p.image_width || null,
      height: p.height || p.image_height || null,
      sourceId: sourceId,
    };
  }).filter(Boolean);
}

async function fetchPosts(state) {
  var source = sourceOf(state);
  var url = buildUrl(source.id, state.query || "", state.page || 0);
  if (!url) return { posts: [], error: "Fuente no soportada", hasMore: false };
  try {
    var res = await kino.fetch(url, {
      headers: { "User-Agent": "SusejingGallery/0.9 (Kino)", Accept: "application/json" },
    });
    if (!res.ok) {
      var hint = "";
      if (res.status === 401 && (source.id === "gelbooru" || source.id === "rule34")) {
        hint = " · Pon api_key y user_id en Ajustes del plugin";
      }
      return { posts: [], error: "Error " + res.status + " · " + source.name + hint, hasMore: false };
    }
    var text = await res.text();
    if (!text || !String(text).trim()) {
      return { posts: [], error: "Respuesta vacia · " + source.name, hasMore: false };
    }
    var data;
    try { data = JSON.parse(text); } catch (_) {
      return { posts: [], error: "JSON invalido · " + source.name, hasMore: false };
    }
    var posts = normalizePosts(source.id, data);
    return { posts: posts, error: null, hasMore: posts.length >= LIMIT - 4 };
  } catch (e) {
    var msg = String((e && e.message) || e);
    if (msg.indexOf("not allowed") !== -1) msg = "Host no permitido · " + source.name;
    return { posts: [], error: msg, hasMore: false };
  }
}

async function loadList(key) {
  try {
    var raw = await kino.storage.get(key);
    if (!raw) return [];
    var list = typeof raw === "string" ? JSON.parse(raw) : raw;
    return Array.isArray(list) ? list : [];
  } catch (_) { return []; }
}

async function saveList(key, list, max) {
  var trimmed = (list || []).slice(0, max);
  await kino.storage.set(key, JSON.stringify(trimmed));
  return trimmed;
}

// ---------- LA TIENDA: catálogo real de los packs ----------

// Lee el manifiesto de un pack en GitHub y lo convierte en tarjetas de
// tienda: cada tema con su PORTADA real (el fondo webp del pack) y su
// color de acento. El catálogo completo se guarda en el almacén con
// TTL de 6 horas: la tienda nace llena y solo se refresca de vez en
// cuando (o con el botón Refrescar).
async function fetchJson(url, ms) {
  try {
    var res = await kino.fetch(url, {
      headers: { "User-Agent": "SusejingGallery/" + VERSION + " (Kino)", Accept: "application/json" },
    });
    if (!res || !res.ok) return null;
    var text = await res.text();
    if (!text) return null;
    return JSON.parse(text);
  } catch (_) { return null; }
}

function temasDeManifest(repo, man) {
  var out = [];
  var lista = Array.isArray(man && man.appThemes) ? man.appThemes : [];
  for (var i = 0; i < lista.length; i++) {
    var t = lista[i] || {};
    var asset = (Array.isArray(t.assets) && t.assets[0]) || null;
    var nombre = (t.name && (t.name.es || t.name.en)) || t.id || ("Tema " + (i + 1));
    out.push({
      id: t.id || ("t" + i),
      nombre: nombre,
      cover: asset && asset.path ? RAW_BASE + repo + "/main/" + asset.path : null,
      accent: (t.colors && t.colors.accent) || null,
      bg: (t.colors && t.colors.background) || null,
      texto: (t.colors && t.colors.textPrimary) || null,
    });
  }
  return out;
}

async function fetchPack(pack) {
  var man = await fetchJson(RAW_BASE + pack.repo + "/main/kino-plugin.json", 8000);
  return {
    repo: pack.repo,
    id: pack.id,
    name: (man && man.name) || pack.name,
    count: man && Array.isArray(man.appThemes) ? man.appThemes.length : pack.count,
    blurb: pack.blurb,
    hasScreen: pack.hasScreen !== false && !!(man && man.screen),
    accent: (man && man.color) || null,
    themes: temasDeManifest(pack.repo, man),
  };
}

async function cargarCatalogo(forzar) {
  var cache = null;
  try {
    var raw = await kino.storage.get(CAT_KEY);
    if (raw) cache = typeof raw === "string" ? JSON.parse(raw) : raw;
  } catch (_) { cache = null; }
  if (!forzar && cache && cache.t && (Date.now() - cache.t) < CAT_TTL && Array.isArray(cache.packs)) {
    return cache.packs;
  }
  // VÍA RÁPIDA: un solo fetch del catálogo consolidado (antes eran 21
  // fetches en paralelo y el «await» dentro de setTab superaba el
  // presupuesto de Kino: la pestaña Packs quedaba muerta).
  try {
    var consolidado = await fetchJson(RAW_BASE + "Susejing/Susejing-Gallery/main/pack-catalog.json", 8000);
    if (consolidado && Array.isArray(consolidado.packs) && consolidado.packs.length) {
      try { await kino.storage.set(CAT_KEY, JSON.stringify({ t: Date.now(), packs: consolidado.packs })); } catch (_) { }
      return consolidado.packs;
    }
  } catch (_) { /* cae al plano lento de abajo */ }
  var resultados = await Promise.all(THEME_PACKS.map(function (p) { return fetchPack(p); }));
  // Un pack que falló no tumba la tienda: entra sin portadas y el
  // botón Refrescar lo reintenta.
  var packs = resultados.map(function (r, i) {
    return r || { repo: THEME_PACKS[i].repo, id: THEME_PACKS[i].id, name: THEME_PACKS[i].name, count: THEME_PACKS[i].count, blurb: THEME_PACKS[i].blurb, hasScreen: THEME_PACKS[i].hasScreen !== false, accent: null, themes: [] };
  });
  try { await kino.storage.set(CAT_KEY, JSON.stringify({ t: Date.now(), packs: packs })); } catch (_) { /* sin almacén */ }
  return packs;
}

function packDeCatalogo(catalogo, packId) {
  for (var i = 0; i < catalogo.length; i++) if (catalogo[i].id === packId) return catalogo[i];
  return null;
}

// EL CATÁLOGO VIVO DE CREADORES: creators.json en el repo de Gallery.
// Editarlo allí reordena/añade secciones SIN actualizar el plugin. Si
// no llega nada, cargarCreadores devuelve null y la tienda usa el plano
// fijo de arriba.
async function cargarCreadores(forzar) {
  var cache = null;
  try {
    var raw = await kino.storage.get(CREAD_KEY);
    if (raw) cache = typeof raw === "string" ? JSON.parse(raw) : raw;
  } catch (_) { cache = null; }
  if (!forzar && cache && cache.t && (Date.now() - cache.t) < CREAD_TTL && Array.isArray(cache.list) && cache.list.length) {
    return cache.list;
  }
  try {
    var vivo = await fetchJson(RAW_BASE + "Susejing/Susejing-Gallery/main/creators.json", 8000);
    if (vivo && Array.isArray(vivo.creators) && vivo.creators.length) {
      var list = vivo.creators.filter(function (c) { return c && c.id && c.nombre && Array.isArray(c.packs) && c.packs.length; });
      if (list.length) {
        try { await kino.storage.set(CREAD_KEY, JSON.stringify({ t: Date.now(), list: list })); } catch (_) { }
        return list;
      }
    }
  } catch (_) { /* cae al plano fijo */ }
  return null;
}

function creadoresDeCache(raw) {
  if (!raw) return null;
  try {
    var cv = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (cv && Array.isArray(cv.list) && cv.list.length) return cv.list;
  } catch (_) { }
  return null;
}

function isFav(favs, post) {
  if (!post || !Array.isArray(favs)) return false;
  var key = postKey(post);
  return favs.some(function (f) { return postKey(f) === key; });
}

function navBar(isEs, tab) {
  return {
    type: "NavigationBar",
    value: tab,
    onChanged: { event: "setTab" },
    items: [
      { key: "browse", icon: "visibility", label: isEs ? "Explorar" : "Browse", labelEn: "Browse" },
      { key: "favorites", icon: "bookmark", label: isEs ? "Favoritos" : "Saved", labelEn: "Saved" },
      { key: "history", icon: "schedule", label: isEs ? "Historial" : "History", labelEn: "History" },
      { key: "packs", icon: "list", label: isEs ? "Temas" : "Themes", labelEn: "Themes" }
    ]
  };
}

function catalogoBase(catalogo) {
  return Array.isArray(catalogo) && catalogo.length ? catalogo : THEME_PACKS.map(function (p) {
    return { repo: p.repo, id: p.id, name: p.name, count: p.count, blurb: p.blurb, hasScreen: p.hasScreen, themes: [] };
  });
}

// v2.0.0 «UNA SECCIÓN POR CREADOR»: cabecera con la portada estrella,
// nombre y conteo, y debajo sus packs. La lista viene de creators.json
// (o del plano fijo); lo que no reclame nadie cae en «Otros creadores».
function cabeceraCreador(cr, suyos, isEs) {
  var nTemas = 0;
  for (var i = 0; i < suyos.length; i++) nTemas += (suyos[i].themes || []).length;
  var kids = [];
  var portada = null;
  for (var j = 0; j < suyos.length && !portada; j++) {
    var ts = suyos[j].themes || [];
    for (var k = 0; k < ts.length; k++) { if (ts[k] && ts[k].cover) { portada = ts[k].cover; break; } }
  }
  if (portada) kids.push({ type: "Image", url: portada, aspect: "16:9", fit: "cover", key: "creadImg_" + cr.id });
  kids.push({ type: "Text", text: cr.nombre, style: "h3" });
  kids.push({
    type: "Text",
    text: suyos.length + (suyos.length === 1 ? " pack · " : " packs · ") + nTemas + (isEs ? " temas" : " themes"),
    style: "caption", color: "muted",
  });
  return [{ type: "Column", gap: 4, key: "creadHead_" + cr.id, children: kids }];
}

function seccionesCreadores(catalogo, creadores, isEs) {
  var packs = catalogoBase(catalogo);
  var lista = Array.isArray(creadores) && creadores.length ? creadores : CREADORES_FIJOS;
  var usados = {};
  var kids = [];
  for (var c = 0; c < lista.length; c++) {
    var cr = lista[c];
    var suyos = [];
    for (var i = 0; i < packs.length; i++) {
      if ((cr.packs || []).indexOf(packs[i].repo) >= 0) { suyos.push(packs[i]); usados[packs[i].repo] = true; }
    }
    if (!suyos.length) continue;
    kids = kids.concat(cabeceraCreador(cr, suyos, isEs));
    kids = kids.concat(themePackCards(suyos, isEs));
  }
  var otros = packs.filter(function (p) { return !usados[p.repo]; });
  if (otros.length) {
    kids = kids.concat(cabeceraCreador({ id: "otros", nombre: isEs ? "Otros creadores" : "Other creators" }, otros, isEs));
    kids = kids.concat(themePackCards(otros, isEs));
  }
  return kids;
}

function themePackCards(catalogo, isEs) {
  var packs = catalogoBase(catalogo);
  return packs.map(function (pack) {
    var portada = null;
    for (var i = 0; i < (pack.themes || []).length; i++) {
      if (pack.themes[i] && pack.themes[i].cover) { portada = pack.themes[i].cover; break; }
    }
    var kids = [];
    if (portada) {
      kids.push({
        type: "Image", url: portada, aspect: "16:9", fit: "cover",
        key: "cover_" + pack.id,
        onTap: { event: "openPack", arg: pack.id },
      });
    }
    kids.push({ type: "Text", text: pack.name, style: "h3" });
    kids.push({ type: "Text", text: pack.count + (isEs ? " temas · " : " themes · ") + pack.blurb, style: "caption", color: "muted" });
    if (!portada) kids.push({ type: "Text", text: isEs ? "Sin portada ahora mismo · toca Refrescar catálogo" : "No cover right now · tap Refresh catalog", style: "caption", color: "muted" });
    var btns = [
      {
        type: "ElevatedButton",
        key: "install_" + pack.id,
        labelText: isEs ? "Instalar pack" : "Install pack",
        labelTextEn: "Install pack",
        onPressed: { go: { installPlugin: { repo: pack.repo } } },
      },
    ];
    if (pack.hasScreen) {
      btns.push({
        type: "ElevatedButton",
        key: "open_" + pack.id,
        labelText: isEs ? "Abrir y aplicar" : "Open and apply",
        labelTextEn: "Open and apply",
        onPressed: { go: { plugin: { repo: pack.repo } } },
      });
      btns.push({
        type: "OutlinedButton",
        key: "ver_" + pack.id,
        labelText: isEs ? "Ver temas" : "View themes",
        labelTextEn: "View themes",
        onPressed: { event: "openPack", arg: pack.id },
      });
    } else {
      btns.push({ type: "Text", text: isEs ? "Tras instalar: Ajustes > Apariencia" : "After install: Settings > Appearance", style: "caption", color: "muted" });
    }
    kids.push({ type: "Row", gap: 8, children: btns });
    return {
      type: "Card", key: "pack_" + pack.id,
      onTap: { event: "openPack", arg: pack.id },
      children: [{ type: "Column", padding: 14, gap: 8, children: kids }],
    };
  });
}

// La ventanita de muestra: la portada REAL del tema en vertical, su
// paleta de colores, flechitas anterior/siguiente y el contador —
// con Aplicar tema e Instalar pack al alcance del pulgar.
function packDetalleView(pack, idx, isEs) {
  var temas = pack.themes || [];
  if (!temas.length) {
    return {
      type: "Scaffold",
      appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, title: pack.name,
        leading: { type: "IconButton", icon: "arrow_back", labelText: isEs ? "Volver" : "Back", onPressed: { event: "closePack" } } },
      body: { type: "SingleChildScrollView", children: [{ type: "Column", padding: 16, gap: 12, children: [
        { type: "Text", text: isEs ? "No pude leer el catálogo de este pack ahora mismo." : "Could not read this pack's catalog right now.", style: "body", color: "muted" },
        { type: "ElevatedButton", labelText: isEs ? "Reintentar" : "Retry", labelTextEn: "Retry", onPressed: { event: "recatalog" } },
        { type: "OutlinedButton", labelText: isEs ? "Volver" : "Back", labelTextEn: "Back", onPressed: { event: "closePack" } },
      ] }] },
    };
  }
  if (idx >= temas.length) idx = 0;
  var t = temas[idx];
  var pos = (idx + 1) + " / " + temas.length;
  var kids = [
    { type: "Image", url: t.cover, aspect: "9:16", fit: "cover", key: "themeCover" },
    { type: "Text", text: t.nombre, style: "h3" },
    { type: "Text", text: pack.name + " · " + pos, style: "caption", color: "muted" },
  ];
  // La paleta del tema: chips de color reales sacados del manifiesto.
  var chips = [];
  var cols = [["accent", t.accent], ["fondo", t.bg], ["texto", t.texto]];
  for (var c = 0; c < cols.length; c++) {
    if (cols[c][1]) {
      chips.push({
        type: "OutlinedButton", key: "chip_" + c,
        labelText: cols[c][0] + " " + cols[c][1],
        labelTextEn: cols[c][0] + " " + cols[c][1],
        onPressed: { go: { url: "https://github.com/" + pack.repo } },
      });
    }
  }
  if (chips.length) kids.push({ type: "Row", gap: 6, children: chips });
  // LA FLECHERA: anterior / contador / siguiente (y también con swipe).
  kids.push({ type: "Row", gap: 8, children: [
    { type: "OutlinedButton", key: "prevT", labelText: isEs ? "← Anterior" : "← Prev", labelTextEn: "← Prev", onPressed: { event: "themePrev" } },
    { type: "OutlinedButton", key: "nextT", labelText: isEs ? "Siguiente →" : "Next →", labelTextEn: "Next →", onPressed: { event: "themeNext" } },
  ] });
  // v2.0.0: el tema del pack convertido directo desde su portada, con
  // la paleta REAL que ya venía en el manifiesto del pack.
  if (t.cover) {
    var colsTema = {};
    if (t.accent) colsTema.accent = t.accent;
    if (t.bg) colsTema.background = t.bg;
    if (t.texto) colsTema.textPrimary = t.texto;
    var payloadPack = { name: String(t.nombre || pack.name || "Tema").slice(0, 40), image: { url: t.cover }, fit: "cover", dim: 0.35 };
    var hayColores = false;
    for (var kCol in colsTema) { if (colsTema.hasOwnProperty(kCol)) { hayColores = true; break; } }
    if (hayColores) payloadPack.colors = colsTema;
    kids.push({
      type: "ElevatedButton", key: "useThemePack",
      labelText: isEs ? "Usar como tema" : "Use as theme", labelTextEn: "Use as theme",
      onPressed: { go: { applyImageTheme: payloadPack } },
    });
  }
  kids.push({ type: "ElevatedButton", labelText: isEs ? "Aplicar tema" : "Apply theme", labelTextEn: "Apply theme", onPressed: { go: { plugin: { repo: pack.repo } } } });
  kids.push({ type: "OutlinedButton", labelText: isEs ? "Instalar pack" : "Install pack", labelTextEn: "Install pack", onPressed: { go: { installPlugin: { repo: pack.repo } } } });
  kids.push({ type: "OutlinedButton", labelText: isEs ? "Volver a la tienda" : "Back to store", labelTextEn: "Back to store", onPressed: { event: "closePack" } });
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, title: pos,
      leading: { type: "IconButton", icon: "arrow_back", labelText: isEs ? "Volver" : "Back", onPressed: { event: "closePack" } } },
    body: { type: "SingleChildScrollView", children: [{
      type: "Column", padding: 14, gap: 10,
      onSwipeLeft: { event: "themeNext" }, onSwipeRight: { event: "themePrev" },
      children: kids,
    }] },
  };
}

// v2.0.0 «CONVIERTE LO QUE VES»: el payload de go.applyImageTheme para
// una imagen cualquiera de la galería. Kino deriva la paleta de la
// imagen; solo enviamos nombre corto, la URL (host aprobado del
// manifiesto) y el ajuste de la foto. Devuelve null si no hay URL.
function fuenteNombre(sourceId) {
  var todas = SOURCES.safe.concat(SOURCES.nsfw);
  for (var i = 0; i < todas.length; i++) if (todas[i].id === sourceId) return todas[i].name;
  return "Galeria";
}
function goTemaDe(p) {
  if (!p) return null;
  var url = p.file || p.sample || p.preview;
  if (!url || String(url).indexOf("https://") !== 0) return null;
  // v2.1.1 «LA QUE CABE»: Kino solo descarga hasta 10 MB para un tema.
  // Una original gigante (PNG de 5000 px, por ejemplo) revienta con
  // «No se pudo usar esta imagen». Estimamos el peso (PNG ~3 B/px,
  // JPEG/WebP ~0,8 B/px) y si no cabe nos vamos a la muestra (JPEG).
  var w = Number(p.width) || 0, h = Number(p.height) || 0;
  var esPng = /\.png(\?|$)/i.test(String(url));
  var peso = w && h ? w * h * (esPng ? 3 : 0.8) : 0;
  if (peso > 9000000) {
    var muestra = p.sample;
    if (muestra && String(muestra).indexOf("https://") === 0 && muestra !== url) url = muestra;
  }
  var tag = String(p.tags || "").split(/\s+/).filter(Boolean)[0] || "";
  var nombre = ("Galeria · " + (tag || fuenteNombre(p.sourceId))).slice(0, 40);
  return { name: nombre, image: { url: url }, fit: "cover", dim: 0.35 };
}

function postGrid(posts, isEs, conMas) {
  if (!posts.length) {
    return [{ type: "Text", text: isEs ? "Sin resultados" : "No results", style: "body", color: "muted" }];
  }
  return [{
    type: "GridView",
    crossAxisCount: 3,
    mainAxisSpacing: 6,
    crossAxisSpacing: 6,
    children: posts.map(function (p) {
      return {
        type: "Card",
        key: "p_" + p.sourceId + "_" + p.id,
        onTap: { event: "openDetail", arg: JSON.stringify({ id: p.id, sourceId: p.sourceId }) },
        children: [{
          type: "Image",
          url: p.preview || p.sample || p.file,
          aspect: "1:1",
          fit: "cover",
        }],
      };
    }),
  }];
}

/* v1.2.0 «EL INSTRUMENTO»: si la pantalla revienta, Kino solo muestra
 * su página genérica. Ahora screen() atrapa el error y pinta DENTRO de
 * Gallery el mensaje y el origen exacto. */
export async function screen(ev) {
  try {
    return await screenInterna(ev);
  } catch (e) {
    const msg = String((e && e.message) || e);
    const pila = String((e && e.stack) || '').split('\n').slice(0, 3).join(' | ').slice(0, 220);
    return {
      type: "Scaffold",
      appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, title: "Diagnóstico Gallery",
        leading: { type: "IconButton", icon: "close", labelText: "Cerrar", onPressed: { close: true } } },
      body: { type: "SingleChildScrollView", children: [{ type: "Column", padding: 16, gap: 10, children: [
        { type: "Text", text: "Gallery no pudo pintar la pantalla", style: "title" },
        { type: "Text", text: msg, style: "body" },
        { type: "Text", text: pila || "(sin pila)", style: "caption", color: "muted" },
        { type: "Text", text: "Manda esta captura al asistente.", style: "caption", color: "muted" },
      ] }] },
    };
  }
}
async function screenInterna({ state, lang }) {
  if (state && state.diagEvento) {
    return { type: "Scaffold",
      appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, title: "Diagnóstico Gallery",
        leading: { type: "IconButton", icon: "close", labelText: "Cerrar", onPressed: { close: true } } },
      body: { type: "SingleChildScrollView", children: [{ type: "Column", padding: 16, gap: 10, children: [
        { type: "Text", text: "Un evento falló", style: "title" },
        { type: "Text", text: String(state.diagEvento), style: "body" },
        { type: "Text", text: "Manda esta captura al asistente.", style: "caption", color: "muted" },
      ] }] } };
  }

  var isEs = lang !== "en";
  state = state || {};
  var section = sectionOf(state);
  var source = sourceOf(state);
  var sources = SOURCES[section];
  var posts = Array.isArray(state.posts) ? state.posts : [];
  var loading = state.loading === true;
  var error = state.error || null;
  var query = state.query || "";
  var hasMore = state.hasMore !== false;
  var favs = Array.isArray(state.favorites) ? state.favorites : [];
  var history = Array.isArray(state.history) ? state.history : [];
  var tab = state.uiTab || "browse";

  if (state.view === "detail" && state.detailPost) {
    var p = state.detailPost;
    var fav = isFav(favs, p);
    var lista = tab === "favorites" ? favs : (tab === "history" ? history : posts);
    var idxP = -1;
    for (var ii = 0; ii < lista.length; ii++) { if (postKey(lista[ii]) === postKey(p)) { idxP = ii; break; } }
    var posTxt = idxP >= 0 ? ((idxP + 1) + " / " + lista.length) : "";
    var tags = String(p.tags || "").split(/\s+/).filter(Boolean).slice(0, 8);
    var tagBtns = [];
    for (var ti = 0; ti < tags.length; ti += 2) {
      var filaT = [];
      for (var tj = ti; tj < Math.min(ti + 2, tags.length); tj++) {
        var tTxt = tags[tj].length > 18 ? tags[tj].slice(0, 17) + "…" : tags[tj];
        filaT.push({
          type: "OutlinedButton",
          key: "tag_" + tj,
          labelText: tTxt,
          labelTextEn: tTxt,
          onPressed: { event: "tagTap", arg: tags[tj] }
        });
      }
      tagBtns.push({ type: "Row", gap: 8, children: filaT });
    }
    var detailKids = [
      { type: "Image", url: p.sample || p.file || p.preview, aspect: "3:4", fit: "contain", key: "shareImg" },
      { type: "Row", gap: 8, children: [
        { type: "OutlinedButton", key: "prevBtn", labelText: isEs ? "← Anterior" : "← Prev", labelTextEn: "← Prev", onPressed: { event: "prevImg" } },
        { type: "Text", text: posTxt, style: "caption", color: "muted" },
        { type: "OutlinedButton", key: "nextBtn", labelText: isEs ? "Siguiente →" : "Next →", labelTextEn: "Next →", onPressed: { event: "nextImg" } },
      ] },
      { type: "Text", text: (p.width && p.height) ? (p.width + "x" + p.height) : source.name, style: "caption", color: "muted" },
      { type: "Text", text: String(p.tags || "").slice(0, 300), style: "caption" }
    ].concat(tagBtns);
    detailKids.push({ type: "ElevatedButton", labelText: fav ? (isEs ? "Quitar favorito" : "Unfavorite") : (isEs ? "Favorito" : "Favorite"), labelTextEn: fav ? "Unfavorite" : "Favorite", onPressed: { event: "toggleFav" } });
    detailKids.push({ type: "ElevatedButton", labelText: isEs ? "Guardar imagen" : "Save image", labelTextEn: "Save image", onPressed: { event: "shareImg" } });
    // v2.0.0: la imagen que estás viendo, convertida en tema de Kino.
    var payloadTema = goTemaDe(p);
    if (payloadTema) {
      detailKids.push({
        type: "ElevatedButton", key: "useThemeImg",
        labelText: isEs ? "Usar como tema" : "Use as theme", labelTextEn: "Use as theme",
        onPressed: { go: { applyImageTheme: payloadTema } },
      });
    }
    detailKids.push({ type: "ElevatedButton", labelText: isEs ? "Abrir imagen" : "Open image", labelTextEn: "Open image", onPressed: { go: { url: p.file || p.sample || p.preview } } });
    detailKids.push({ type: "OutlinedButton", labelText: isEs ? "Volver" : "Back", labelTextEn: "Back", onPressed: { event: "closeDetail" } });
    return {
      type: "Scaffold",
      appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, title: posTxt || "Susejing Gallery",
        leading: { type: "IconButton", icon: "arrow_back", labelText: isEs ? "Volver" : "Back", onPressed: { event: "closeDetail" } } },
      bottomNavigationBar: navBar(isEs, tab),
      body: { type: "SingleChildScrollView", zoom: true, flex: 1, children: [{
        type: "Column", key: "detailCol", padding: 16, gap: 12,
        onSwipeLeft: { event: "nextImg" }, onSwipeRight: { event: "prevImg" },
        children: detailKids }] }
    };
  }

  var body = [];

  // LA VENTANITA DE MUESTRA: vista de un pack con sus temas y flechitas.
  if (state.view === "pack" && state.packView) {
    var catalogoP = Array.isArray(state.packCatalog) ? state.packCatalog : [];
    var packV = packDeCatalogo(catalogoP, state.packView.packId);
    if (packV) {
      return packDetalleView(packV, state.packView.idx || 0, isEs);
    }
  }



  if (tab === "packs") {
    body.push({ type: "Text", text: isEs ? "Tienda de temas Susejing" : "Susejing theme store", style: "title" });
    body.push({
      type: "Text",
      text: isEs
        ? "Cada creador tiene su sección. Toca un pack para ver sus temas con flechitas, aplícalo, o convierte en tema cualquier imagen que veas por ahí con «Usar como tema»."
        : "Every creator has their own section. Tap a pack to browse its themes with arrows, apply one, or turn any image you see into your theme with \"Use as theme\".",
      style: "body",
      color: "muted",
    });
    body.push({
      type: "ElevatedButton",
      key: "recatalogBtn",
      labelText: isEs ? "Refrescar catálogo" : "Refresh catalog",
      labelTextEn: "Refresh catalog",
      onPressed: { event: "recatalog" },
    });
    if (state.catalogMsg) body.push({ type: "Text", text: state.catalogMsg, style: "caption", color: "muted" });
    var cargando = state.catalogLoading === true;
    if (cargando) {
      body.push({ type: "CircularProgressIndicator" });
      body.push({ type: "Text", text: isEs ? "Leyendo el catálogo de los packs..." : "Reading pack catalogs...", style: "body", color: "muted" });
    }
    body = body.concat(seccionesCreadores(state.packCatalog, state.creadores, isEs));
  } else if (tab === "favorites") {
    body.push({ type: "Text", text: isEs ? "Favoritos" : "Favorites", style: "title" });
    body = body.concat(postGrid(favs, isEs, false));
  } else if (tab === "history") {
    body.push({ type: "Text", text: isEs ? "Historial" : "History", style: "title" });
    body = body.concat(postGrid(history, isEs, false));
  } else {
    body.push({
      type: "Row",
      gap: 8,
      children: [
        {
          type: "Button",
          key: "sec_safe",
          variant: section === "safe" ? "primary" : "secondary",
          labelText: "Safe",
          onPressed: { event: "changeSection", arg: "safe" },
        },
        {
          type: "Button",
          key: "sec_nsfw",
          variant: section === "nsfw" ? "primary" : "secondary",
          labelText: "18+",
          onPressed: { event: "changeSection", arg: "nsfw" },
        },
        {
          // v2.1.0 «EL ATAJITO»: la sección Creadores, junto a 18+,
          // salta directo a la tienda de temas (pestaña Temas).
          // v2.1.1: el arg viaja DENTRO de la acción (Kino lo ignora si
          // va al lado cuando la acción es un objeto) — por eso no navega.
          type: "Button",
          key: "sec_creadores",
          variant: "secondary",
          labelText: isEs ? "Creadores" : "Creators",
          labelTextEn: "Creators",
          onPressed: { event: "setTab", arg: "packs" },
        },
      ],
    });

    if (section === "nsfw" && !nsfwAllowed()) {
      body.push({
        type: "Text",
        text: isEs
          ? "18+ bloqueado. Activa Mostrar seccion 18+ en Ajustes del plugin (pide el PIN parental de Kino)."
          : "18+ locked. Enable Show 18+ section in plugin Settings (asks for Kino parental PIN).",
        style: "body",
        color: "muted",
      });
    } else {
      body.push({
        type: "TextField",
        key: "search",
        kind: "search",
        labelText: isEs ? "Buscar tags..." : "Search tags...",
        labelTextEn: "Search tags...",
        value: query,
        onSubmitted: "search",
      });

      body.push({
        type: "DropdownButton",
        key: "srcDrop",
        labelText: isEs ? "Fuente" : "Source",
        labelTextEn: "Source",
        value: source.id,
        onChanged: "changeSource",
        options: sources.map(function (s) { return { value: s.id, label: s.name }; })
      });

      if (loading && posts.length === 0) {
        body.push({ type: "CircularProgressIndicator" });
        body.push({ type: "Text", text: isEs ? "Cargando..." : "Loading...", color: "muted" });
      } else if (error) {
        body.push({ type: "Text", text: error, style: "body", color: "error" });
        body.push({
          type: "ElevatedButton",
          labelText: isEs ? "Reintentar" : "Retry",
          labelTextEn: "Retry",
          onPressed: { event: "reload" },
        });
      } else {
        body = body.concat(postGrid(posts, isEs));
        if (state.masMsg) body.push({ type: "Text", text: state.masMsg, style: "caption", color: "muted" });
        if (hasMore && posts.length > 0) {
          body.push({
            type: "ElevatedButton",
            labelText: isEs ? "Cargar mas" : "Load more",
            labelTextEn: "Load more",
            onPressed: { event: "loadMore" },
          });
        }
      }
    }
  }

  return {
    type: "Scaffold",
    appBar: {
      type: "AppBar",
      mergeWithKinoBar: true,
      dense: true,
      title: "Susejing Gallery",
      leading: {
        type: "IconButton",
        icon: "close",
        labelText: isEs ? "Cerrar" : "Close",
        onPressed: { close: true },
      },
    },
    bottomNavigationBar: navBar(isEs, tab),
    body: {
      type: "SingleChildScrollView",
      children: [{ type: "Column", padding: 12, gap: 10, children: body }],
    },
  };
}

/* v1.2.0: los eventos también atrapan: si «open» revienta, el estado
 * lleva el diagnóstico y la pantalla lo pinta en vez de morir. */
export async function screenEvent(ev) {
  try {
    return await screenEventoInterna(ev);
  } catch (e) {
    const msg = String((e && e.message) || e);
    const base = (ev && ev.state) || {};
    return { state: Object.assign({}, base, { diagEvento: msg, uiTab: base.uiTab || 'browse' }) };
  }
}
async function screenEventoInterna({ name, arg, value, state, lang }) {
  var isEs = lang !== "en";
  state = state || {};

  if (name === "open") {
    var favs = await loadList(FAV_KEY);
    var hist = await loadList(HIST_KEY);
var init = {
      uiTab: "browse",
      section: "safe",
      sourceId: "safebooru",
      query: "",
      page: 0,
      posts: [],
      loading: true,
      error: null,
      hasMore: true,
      favorites: favs,
      history: hist,
      view: null,
      detailPost: null,
    };
    var result = await fetchPosts(init);
    init.posts = result.posts;
    init.error = result.error;
    init.hasMore = result.hasMore;
    init.loading = false;
    // El «open» TERMINA AQUÍ, igual que en la 1.0.1 que sí cargó fuentes
    // en el teléfono: ni catálogo ni caché en este evento. Kino corta el
    // evento si el return se retrasa aunque sea un pelo.
    // OJO: el catálogo de la tienda NO se trae aquí — su lectura (21
    // manifiestos) retrasaba el «open» tanto que Kino cortaba y las
    // fuentes quedaban sin datos. Se trae al entrar a la pestaña Packs.
    return { state: init };
  }

  if (name === "setTab") {
    var t = String(arg || value || "browse").replace(/^nb_/, "");
    var MAPA = { browse: "browse", favorites: "favorites", fav: "favorites", history: "history", hist: "history", packs: "packs" };
    t = MAPA[t] || "browse";
    var ns = Object.assign({}, state, { uiTab: t, view: null, detailPost: null, packView: null });
    // setTab es 100% SÍNCRONO: ni red ni storage. Kino corta cualquier
    // evento que pague un await (le pasó hasta con storage local).
    // La caché se lee en «open» y la red va en «recatalog».
    return { state: ns };
  }

  if (name === "changeSection") {
    var sec = arg === "nsfw" ? "nsfw" : "safe";
    var list = SOURCES[sec];
    var newState = Object.assign({}, state, {
      section: sec,
      sourceId: list[0].id,
      page: 0,
      posts: [],
      loading: true,
      error: null,
      query: state.query || "",
    });
    var res = await fetchPosts(newState);
    newState.posts = res.posts;
    newState.error = res.error;
    newState.hasMore = res.hasMore;
    newState.loading = false;
    return { state: newState };
  }

  if (name === "changeSource") {
    var newState2 = Object.assign({}, state, {
      sourceId: arg || value,
      page: 0,
      posts: [],
      loading: true,
      error: null,
    });
    var res2 = await fetchPosts(newState2);
    newState2.posts = res2.posts;
    newState2.error = res2.error;
    newState2.hasMore = res2.hasMore;
    newState2.loading = false;
    return { state: newState2 };
  }

  if (name === "search") {
    var q = normalizeQuery(arg || "");
    var newState3 = Object.assign({}, state, {
      query: q,
      page: 0,
      posts: [],
      loading: true,
      error: null,
    });
    var res3 = await fetchPosts(newState3);
    newState3.posts = res3.posts;
    newState3.error = res3.error;
    newState3.hasMore = res3.hasMore;
    newState3.loading = false;
    return { state: newState3 };
  }

  if (name === "reload") {
    var newState4 = Object.assign({}, state, { page: 0, posts: [], loading: true, error: null });
    var res4 = await fetchPosts(newState4);
    newState4.posts = res4.posts;
    newState4.error = res4.error;
    newState4.hasMore = res4.hasMore;
    newState4.loading = false;
    return { state: newState4 };
  }

  if (name === "loadMore") {
    /* v2.1.1 «EL QUE NO BORRA»: si la página nueva falla, la parrilla
     * se queda intacta y un aviso pequeño dice por qué (antes el error
     * reemplazaba TODO el cuerpo y parecía que el botón rompía la app).
     * Si llega, se deduplica contra lo que ya estaba (por si la fuente
     * repite página) y solo se suman las de verdad nuevas. */
    var nextPage = (state.page || 0) + 1;
    var newState5 = Object.assign({}, state, { page: nextPage, loading: true });
    var res5 = await fetchPosts(newState5);
    if (res5.error) {
      return {
        state: Object.assign({}, state, { page: nextPage, loading: false, error: null, masMsg: (isEs ? "No cargó la página " : "Could not load page ") + nextPage + " · " + res5.error }),
        toast: isEs ? "No cargó la página nueva: " + res5.error : "Could not load next page: " + res5.error,
        toastEn: "Could not load next page: " + res5.error,
      };
    }
    var yaVistos = {};
    var viejos = Array.isArray(state.posts) ? state.posts : [];
    for (var iv5 = 0; iv5 < viejos.length; iv5++) yaVistos[postKey(viejos[iv5])] = true;
    var nuevos5 = (res5.posts || []).filter(function (p) { return !yaVistos[postKey(p)]; });
    var merged = viejos.concat(nuevos5);
    newState5.posts = merged;
    newState5.error = null;
    newState5.hasMore = res5.hasMore;
    newState5.loading = false;
    newState5.masMsg = null;
    return { state: newState5 };
  }

  if (name === "openDetail") {
    try {
      var info = typeof arg === "string" ? JSON.parse(arg) : arg;
      var posts = state.posts || [];
      var post = posts.find(function (p) { return p.id === info.id && p.sourceId === info.sourceId; });
      if (!post) {
        var favs = state.favorites || [];
        post = favs.find(function (p) { return p.id === info.id && p.sourceId === info.sourceId; });
      }
      if (!post) {
        var hist = state.history || [];
        post = hist.find(function (p) { return p.id === info.id && p.sourceId === info.sourceId; });
      }
      if (!post) return null;
      var hist2 = Array.isArray(state.history) ? state.history.slice() : [];
      hist2 = hist2.filter(function (h) { return postKey(h) !== postKey(post); });
      hist2.unshift(post);
      hist2 = await saveList(HIST_KEY, hist2, MAX_HIST);
      return {
        state: Object.assign({}, state, { view: "detail", detailPost: post, history: hist2 }),
      };
    } catch (_) { return null; }
  }

  if (name === "closeDetail") {
    return { state: Object.assign({}, state, { view: null, detailPost: null }) };
  }

  // ---------- LA TIENDA: eventos de pack ----------

  if (name === "openPack") {
    var packId = String(arg || "");
    var cat = Array.isArray(state.packCatalog) ? state.packCatalog : null;
    if (!cat) {
      try { cat = await cargarCatalogo(false); } catch (_) { cat = null; }
    }
    if (!cat || !packDeCatalogo(cat, packId)) return null;
    return { state: Object.assign({}, state, { view: "pack", packView: { packId: packId, idx: 0 }, packCatalog: cat }) };
  }

  if (name === "closePack") {
    return { state: Object.assign({}, state, { view: null, packView: null }) };
  }

  if (name === "themeNext" || name === "themePrev") {
    if (!state.packView) return null;
    var cat3 = Array.isArray(state.packCatalog) ? state.packCatalog : [];
    var pk3 = packDeCatalogo(cat3, state.packView.packId);
    if (!pk3 || !pk3.themes || !pk3.themes.length) return null;
    var ix3 = state.packView.idx || 0;
    ix3 = name === "themeNext" ? (ix3 + 1) % pk3.themes.length : (ix3 - 1 + pk3.themes.length) % pk3.themes.length;
    return { state: Object.assign({}, state, { packView: { packId: pk3.id, idx: ix3 } }) };
  }

  if (name === "recatalog") {
    /* v1.3.0 «LA DESPENSA VENCIDA SIRVE»: el catálogo que el teléfono ya
     * guardó alguna vez se sirve AL INSTANTE (aunque esté vencido) —
     * portadas sin esperar la red, que era lo que el usuario pedía — y
     * el refresco por red corre EN SEGUNDO PLANO para la próxima vez
     * (cargarCatalogo ya lo guarda en storage al aterrizar). Si no hay
     * caché, la ruta con red y mensaje veraz de la 1.0.9. */
    var catVieja = null;
    try {
      var rawV = await kino.storage.get(CAT_KEY);
      if (rawV) {
        var cv = typeof rawV === "string" ? JSON.parse(rawV) : rawV;
        if (cv && Array.isArray(cv.packs) && cv.packs.length) catVieja = cv;
      }
    } catch (_) { catVieja = null; }
    if (catVieja) {
      var nTemasV = 0;
      for (var iv = 0; iv < catVieja.packs.length; iv++) nTemasV += (catVieja.packs[iv].themes || []).length;
      var msgV = "";
      if (nTemasV > 0) {
        msgV = isEs ? "Portadas desde la memoria del teléfono (" + nTemasV + " temas) · actualizando en segundo plano" : "Covers from phone storage (" + nTemasV + " themes) · refreshing in background";
      } else {
        msgV = isEs ? "El catálogo guardado vino vacío · revisa tu internet y reintenta" : "The stored catalog came empty · check your connection and retry";
      }
      cargarCatalogo(true).then(function () { /* el fresco queda guardado para la próxima */ }).catch(function () { });
      // v2.0.0: los creadores se sirven de la memoria local al instante
      // y se refrescan en segundo plano para la próxima.
      var creadV = null;
      try { creadV = creadoresDeCache(await kino.storage.get(CREAD_KEY)); } catch (_) { creadV = null; }
      cargarCreadores(true).then(function () { }).catch(function () { });
      return { state: Object.assign({}, state, { packCatalog: catVieja.packs, creadores: creadV, catalogLoading: false, catalogMsg: msgV }) };
    }
    var cat4 = null;
    try { cat4 = await cargarCatalogo(true); } catch (_) { cat4 = null; }
    var cread4 = null;
    try { cread4 = await cargarCreadores(true); } catch (_) { cread4 = null; }
    var msg4 = "";
    if (Array.isArray(cat4) && cat4.length) {
      var nTemas = 0;
      for (var i4 = 0; i4 < cat4.length; i4++) nTemas += (cat4[i4].themes || []).length;
      if (nTemas > 0) {
        msg4 = isEs ? "Catálogo listo: " + cat4.length + " packs, " + nTemas + " temas con portada" : "Catalog ready: " + cat4.length + " packs, " + nTemas + " themes with covers";
      } else {
        msg4 = isEs ? "No se pudo leer el catálogo · revisa tu internet y reintenta" : "Could not read catalog · check your connection and retry";
      }
    } else {
      msg4 = isEs ? "No se pudo leer el catálogo · revisa tu internet y reintenta" : "Could not read catalog · check your connection and retry";
    }
    return { state: Object.assign({}, state, { packCatalog: cat4, creadores: cread4, catalogLoading: false, catalogMsg: msg4 }) };
  }

  if (name === "toggleFav") {
    var post = state.detailPost;
    if (!post) return null;
    var favs2 = Array.isArray(state.favorites) ? state.favorites.slice() : [];
    if (isFav(favs2, post)) {
      favs2 = favs2.filter(function (f) { return postKey(f) !== postKey(post); });
    } else {
      favs2.unshift(post);
    }
    favs2 = await saveList(FAV_KEY, favs2, MAX_FAV);
    return {
      state: Object.assign({}, state, { favorites: favs2 }),
      toast: isEs ? "Favoritos actualizados" : "Favorites updated",
    };
  }


  if (name === "nextImg" || name === "prevImg") {
    var lista2 = state.uiTab === "favorites" ? (state.favorites || []) : (state.uiTab === "history" ? (state.history || []) : (state.posts || []));
    var p2 = state.detailPost;
    if (!p2 || !lista2.length) return null;
    var ix = -1;
    for (var k = 0; k < lista2.length; k++) { if (postKey(lista2[k]) === postKey(p2)) { ix = k; break; } }
    if (ix < 0) ix = 0;
    ix = name === "nextImg" ? (ix + 1) % lista2.length : (ix - 1 + lista2.length) % lista2.length;
    return { state: Object.assign({}, state, { detailPost: lista2[ix] }) };
  }

  if (name === "shareImg") {
    return { share: { key: "shareImg" } };
  }

  if (name === "tagTap") {
    var q2 = normalizeQuery(arg || "");
    if (!q2) return null;
    var ns = Object.assign({}, state, { view: null, detailPost: null, uiTab: "browse", query: q2, page: 0, posts: [], loading: true, error: null });
    var r2 = await fetchPosts(ns);
    ns.posts = r2.posts;
    ns.error = r2.error;
    ns.hasMore = r2.hasMore;
    ns.loading = false;
    return { state: ns };
  }

  return null;
}
