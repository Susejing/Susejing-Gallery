// Susejing Gallery v0.9.7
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
      { key: "browse", icon: "image", label: isEs ? "Explorar" : "Browse", labelEn: "Browse" },
      { key: "favorites", icon: "bookmark", label: isEs ? "Favoritos" : "Saved", labelEn: "Saved" },
      { key: "history", icon: "schedule", label: isEs ? "Historial" : "History", labelEn: "History" },
      { key: "packs", icon: "list", label: isEs ? "Packs" : "Packs", labelEn: "Packs" }
    ]
  };
}

function themePackCards(isEs) {
  return THEME_PACKS.map(function (pack) {
    var kids = [
      { type: "Text", text: pack.name, style: "h3" },
      { type: "Text", text: pack.count + (isEs ? " temas · " : " themes · ") + pack.blurb, style: "caption", color: "muted" },
      {
        type: "ElevatedButton",
        key: "install_" + pack.id,
        labelText: isEs ? "Instalar pack" : "Install pack",
        labelTextEn: "Install pack",
        onPressed: { go: { installPlugin: { repo: pack.repo } } },
      },
    ];
    if (pack.hasScreen) {
      kids.push({
        type: "ElevatedButton",
        key: "open_" + pack.id,
        labelText: isEs ? "Abrir y aplicar" : "Open and apply",
        labelTextEn: "Open and apply",
        onPressed: { go: { plugin: { repo: pack.repo } } },
      });
    } else {
      kids.push({
        type: "Text",
        text: isEs ? "Tras instalar: Ajustes > Apariencia" : "After install: Settings > Appearance",
        style: "caption",
        color: "muted",
      });
    }
    return { type: "Card", key: "pack_" + pack.id, children: [{ type: "Column", padding: 14, gap: 8, children: kids }] };
  });
}

function postGrid(posts, isEs) {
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

export async function screen({ state, lang }) {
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
      { type: "Text", text: posTxt, style: "caption", color: "muted" },
      { type: "Text", text: (p.width && p.height) ? (p.width + "x" + p.height) : source.name, style: "caption", color: "muted" },
      { type: "Text", text: String(p.tags || "").slice(0, 300), style: "caption" }
    ].concat(tagBtns);
    detailKids.push({ type: "ElevatedButton", labelText: fav ? (isEs ? "Quitar favorito" : "Unfavorite") : (isEs ? "Favorito" : "Favorite"), labelTextEn: fav ? "Unfavorite" : "Favorite", onPressed: "toggleFav" });
    detailKids.push({ type: "ElevatedButton", labelText: isEs ? "Guardar imagen" : "Save image", labelTextEn: "Save image", onPressed: "shareImg" });
    detailKids.push({ type: "ElevatedButton", labelText: isEs ? "Abrir imagen" : "Open image", labelTextEn: "Open image", onPressed: { go: { url: p.file || p.sample || p.preview } } });
    detailKids.push({ type: "OutlinedButton", labelText: isEs ? "Volver" : "Back", labelTextEn: "Back", onPressed: "closeDetail" });
    return {
      type: "Scaffold",
      appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, title: posTxt || "Susejing Gallery",
        leading: { type: "IconButton", icon: "arrow_back", labelText: isEs ? "Volver" : "Back", onPressed: "closeDetail" } },
      bottomNavigationBar: navBar(isEs, tab),
      body: { type: "SingleChildScrollView", zoom: true, flex: 1, children: [{
        type: "Column", key: "detailCol", padding: 16, gap: 12,
        onSwipeLeft: { event: "nextImg" }, onSwipeRight: { event: "prevImg" },
        children: detailKids }] }
    };
  }

  var body = [];



  if (tab === "packs") {
    body.push({ type: "Text", text: isEs ? "Packs de temas Susejing" : "Susejing theme packs", style: "title" });
    body.push({
      type: "Text",
      text: isEs
        ? "Instalar abre la hoja de Kino. Abrir y aplicar entra al pack para Aplicar tema."
        : "Install opens Kino sheet. Open and apply goes to the pack to Apply theme.",
      style: "body",
      color: "muted",
    });
    body = body.concat(themePackCards(isEs));
  } else if (tab === "favorites") {
    body.push({ type: "Text", text: isEs ? "Favoritos" : "Favorites", style: "title" });
    body = body.concat(postGrid(favs, isEs));
  } else if (tab === "history") {
    body.push({ type: "Text", text: isEs ? "Historial" : "History", style: "title" });
    body = body.concat(postGrid(history, isEs));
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
          onPressed: "changeSection",
          arg: "safe",
        },
        {
          type: "Button",
          key: "sec_nsfw",
          variant: section === "nsfw" ? "primary" : "secondary",
          labelText: "18+",
          onPressed: "changeSection",
          arg: "nsfw",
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
          onPressed: "reload",
        });
      } else {
        body = body.concat(postGrid(posts, isEs));
        if (hasMore && posts.length > 0) {
          body.push({
            type: "ElevatedButton",
            labelText: isEs ? "Cargar mas" : "Load more",
            labelTextEn: "Load more",
            onPressed: "loadMore",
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

export async function screenEvent({ name, arg, value, state, lang }) {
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
    return { state: init };
  }

  if (name === "setTab") {
    var t = String(arg || value || "browse").replace(/^nb_/, "");
    var MAPA = { browse: "browse", favorites: "favorites", fav: "favorites", history: "history", hist: "history", packs: "packs" };
    t = MAPA[t] || "browse";
    return { state: Object.assign({}, state, { uiTab: t, view: null, detailPost: null }) };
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
    var nextPage = (state.page || 0) + 1;
    var newState5 = Object.assign({}, state, { page: nextPage, loading: true });
    var res5 = await fetchPosts(newState5);
    var merged = (state.posts || []).concat(res5.posts || []);
    newState5.posts = merged;
    newState5.error = res5.error;
    newState5.hasMore = res5.hasMore;
    newState5.loading = false;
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
