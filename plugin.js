// Susejing Gallery v0.8.0
// Pestana Temas: todos los packs Susejing + instalar / abrir / aplicar desde el pack

const THEME_PACKS = [
  {
    "repo": "Susejing/Susejing-Themes",
    "id": "susejing-themes",
    "name": "Susejing Themes",
    "themes": [
      {"id": "susejing-night", "nameEs": "Susejing Noche", "nameEn": "Susejing Night"},
      {"id": "susejing-sakura", "nameEs": "Susejing Sakura", "nameEn": "Susejing Sakura"},
      {"id": "susejing-cyan", "nameEs": "Susejing Cian", "nameEn": "Susejing Cyan"},
      {"id": "susejing-ember", "nameEs": "Susejing Ascua", "nameEn": "Susejing Ember"}
    ]
  },
  {
    "repo": "Susejing/Susejing-Themes-BG",
    "id": "susejing-themes-bg",
    "name": "Susejing Themes BG",
    "themes": [
      {"id": "ninja-night", "nameEs": "Ninja Noche", "nameEn": "Ninja Night"},
      {"id": "nte-city", "nameEs": "NTE Ciudad", "nameEn": "NTE City"},
      {"id": "nte-spiral", "nameEs": "NTE Espiral", "nameEn": "NTE Spiral"},
      {"id": "nte-neon", "nameEs": "NTE Neon", "nameEn": "NTE Neon"},
      {"id": "golden-field", "nameEs": "Campo Dorado", "nameEn": "Golden Field"},
      {"id": "sunset-duo", "nameEs": "Atardecer Duo", "nameEn": "Sunset Duo"},
      {"id": "princess-gold", "nameEs": "Princesa Oro", "nameEn": "Princess Gold"},
      {"id": "zzz-crew", "nameEs": "ZZZ Crew", "nameEn": "ZZZ Crew"}
    ]
  },
  {
    "repo": "Susejing/Susejing-Themes-DAL",
    "id": "susejing-themes-dal",
    "name": "Susejing Themes DAL",
    "themes": [
      {"id": "kurumi-gothic", "nameEs": "Kurumi Gothic", "nameEn": "Kurumi Gothic"},
      {"id": "kurumi-clocks", "nameEs": "Kurumi Clocks", "nameEn": "Kurumi Clocks"},
      {"id": "kurumi-city", "nameEs": "Kurumi City", "nameEn": "Kurumi City"},
      {"id": "miku-ice", "nameEs": "Miku Ice", "nameEn": "Miku Ice"},
      {"id": "kurumi-twin", "nameEs": "Kurumi Twin", "nameEn": "Kurumi Twin"},
      {"id": "majikoi-night", "nameEs": "Majikoi Night", "nameEn": "Majikoi Night"},
      {"id": "majikoi-ember", "nameEs": "Majikoi Ember", "nameEn": "Majikoi Ember"},
      {"id": "majikoi-blade", "nameEs": "Majikoi Blade", "nameEn": "Majikoi Blade"}
    ]
  },
  {
    "repo": "Susejing/Susejing-Themes-Sakura",
    "id": "susejing-themes-sakura",
    "name": "Susejing Themes Sakura",
    "themes": [
      {"id": "maid-fence", "nameEs": "Maid Fence", "nameEn": "Maid Fence"},
      {"id": "halloween-devil", "nameEs": "Halloween Devil", "nameEn": "Halloween Devil"},
      {"id": "cafe-maid", "nameEs": "Cafe Maid", "nameEn": "Cafe Maid"},
      {"id": "sky-duo", "nameEs": "Sky Duo", "nameEn": "Sky Duo"},
      {"id": "moon-twins", "nameEs": "Moon Twins", "nameEn": "Moon Twins"},
      {"id": "night-wave", "nameEs": "Night Wave", "nameEn": "Night Wave"},
      {"id": "sakura-hug", "nameEs": "Sakura Hug", "nameEn": "Sakura Hug"},
      {"id": "grass-couple", "nameEs": "Grass Couple", "nameEn": "Grass Couple"}
    ]
  },
  {
    "repo": "Susejing/Susejing-Themes-Sakura-2",
    "id": "susejing-themes-sakura-2",
    "name": "Susejing Themes Sakura 2",
    "themes": [
      {"id": "night-window", "nameEs": "Night Window", "nameEn": "Night Window"},
      {"id": "umbrella-sunset", "nameEs": "Umbrella Sunset", "nameEn": "Umbrella Sunset"},
      {"id": "stairs-look", "nameEs": "Stairs Look", "nameEn": "Stairs Look"},
      {"id": "maid-wind", "nameEs": "Maid Wind", "nameEn": "Maid Wind"},
      {"id": "maid-intimate", "nameEs": "Maid Intimate", "nameEn": "Maid Intimate"},
      {"id": "sakura-path", "nameEs": "Sakura Path", "nameEn": "Sakura Path"},
      {"id": "mural-group", "nameEs": "Mural Group", "nameEn": "Mural Group"},
      {"id": "sakura-tree", "nameEs": "Sakura Tree", "nameEn": "Sakura Tree"}
    ]
  },
  {
    "repo": "Susejing/Susejing-Themes-ZZZ",
    "id": "susejing-themes-zzz",
    "name": "Susejing Themes ZZZ",
    "themes": [
      {"id": "jane-doe", "nameEs": "Jane Doe", "nameEn": "Jane Doe"},
      {"id": "nicole-pink", "nameEs": "Nicole Pink", "nameEn": "Nicole Pink"},
      {"id": "cunning-hares", "nameEs": "Cunning Hares", "nameEn": "Cunning Hares"},
      {"id": "hoshimi-miyabi", "nameEs": "Hoshimi Miyabi", "nameEn": "Hoshimi Miyabi"},
      {"id": "proxy-bench", "nameEs": "Proxy Bench", "nameEn": "Proxy Bench"},
      {"id": "anby-neon", "nameEs": "Anby Neon", "nameEn": "Anby Neon"},
      {"id": "soukaku", "nameEs": "Soukaku", "nameEn": "Soukaku"},
      {"id": "victoria-night", "nameEs": "Victoria Night", "nameEn": "Victoria Night"}
    ]
  },
  {
    "repo": "Susejing/Susejing-Themes-ZZZ-2",
    "id": "susejing-themes-zzz-2",
    "name": "Susejing Themes ZZZ 2",
    "themes": [
      {"id": "gentle-house", "nameEs": "Gentle House", "nameEn": "Gentle House"},
      {"id": "random-play", "nameEs": "Random Play", "nameEn": "Random Play"},
      {"id": "belle-closeup", "nameEs": "Belle Closeup", "nameEn": "Belle Closeup"},
      {"id": "shopping-day", "nameEs": "Shopping Day", "nameEn": "Shopping Day"},
      {"id": "bangboo-screens", "nameEs": "Bangboo Screens", "nameEn": "Bangboo Screens"},
      {"id": "mooncakes", "nameEs": "Mooncakes", "nameEn": "Mooncakes"},
      {"id": "skate-crew", "nameEs": "Skate Crew", "nameEn": "Skate Crew"},
      {"id": "new-eridu-street", "nameEs": "New Eridu Street", "nameEn": "New Eridu Street"}
    ]
  },
  {
    "repo": "Susejing/Susejing-Themes-ZZZ-3",
    "id": "susejing-themes-zzz-3",
    "name": "Susejing Themes ZZZ 3",
    "themes": [
      {"id": "belle-vampire", "nameEs": "Belle Vampire", "nameEn": "Belle Vampire"},
      {"id": "halloween-crew", "nameEs": "Halloween Crew", "nameEn": "Halloween Crew"},
      {"id": "ellen-maid", "nameEs": "Ellen Maid", "nameEn": "Ellen Maid"},
      {"id": "belle-bangboo", "nameEs": "Belle Bangboo", "nameEn": "Belle Bangboo"},
      {"id": "miyabi-reach", "nameEs": "Miyabi Reach", "nameEn": "Miyabi Reach"},
      {"id": "anby-burger", "nameEs": "Anby Burger", "nameEn": "Anby Burger"},
      {"id": "corin-lanterns", "nameEs": "Corin Lanterns", "nameEn": "Corin Lanterns"},
      {"id": "ellen-halloween", "nameEs": "Ellen Halloween", "nameEn": "Ellen Halloween"}
    ]
  },
  {
    "repo": "Susejing/Susejing-Themes-ZZZ-4",
    "id": "susejing-themes-zzz-4",
    "name": "Susejing Themes ZZZ 4",
    "themes": [
      {"id": "anby-low", "nameEs": "Anby Low", "nameEn": "Anby Low"},
      {"id": "anby-heart", "nameEs": "Anby Heart", "nameEn": "Anby Heart"},
      {"id": "belle-laugh", "nameEs": "Belle Laugh", "nameEn": "Belle Laugh"},
      {"id": "jane-leather", "nameEs": "Jane Leather", "nameEn": "Jane Leather"},
      {"id": "belle-birthday", "nameEs": "Belle Birthday", "nameEn": "Belle Birthday"},
      {"id": "belle-kitchen", "nameEs": "Belle Kitchen", "nameEn": "Belle Kitchen"},
      {"id": "cheerleader-reach", "nameEs": "Cheerleader Reach", "nameEn": "Cheerleader Reach"},
      {"id": "pink-room", "nameEs": "Pink Room", "nameEn": "Pink Room"}
    ]
  },
  {
    "repo": "Susejing/Susejing-Themes-ZZZ-5",
    "id": "susejing-themes-zzz-5",
    "name": "Susejing Themes ZZZ 5",
    "themes": [
      {"id": "arcade-duo", "nameEs": "Arcade Duo", "nameEn": "Arcade Duo"},
      {"id": "belle-cat-sit", "nameEs": "Belle Cat Sit", "nameEn": "Belle Cat Sit"},
      {"id": "belle-cat-stand", "nameEs": "Belle Cat Stand", "nameEn": "Belle Cat Stand"},
      {"id": "movie-night", "nameEs": "Movie Night", "nameEn": "Movie Night"},
      {"id": "movie-kiss", "nameEs": "Movie Kiss", "nameEn": "Movie Kiss"},
      {"id": "belle-closet", "nameEs": "Belle Closet", "nameEn": "Belle Closet"},
      {"id": "belle-selfie", "nameEs": "Belle Selfie", "nameEn": "Belle Selfie"},
      {"id": "belle-couch", "nameEs": "Belle Couch", "nameEn": "Belle Couch"}
    ]
  },
  {
    "repo": "Susejing/Susejing-Theme",
    "id": "theme-susejlegend",
    "name": "SusejLegend Theme",
    "themes": [
      {"id": "susejlegend", "nameEs": "SusejLegend", "nameEn": "SusejLegend"}
    ]
  }
];

function isEs(lang) {
  return String(lang || kino.lang || "es").toLowerCase().indexOf("en") !== 0;
}

function packCard(pack, es) {
  var themeNames = pack.themes
    .slice(0, 6)
    .map(function (t) { return es ? t.nameEs : t.nameEn; })
    .join(" \u00b7 ");
  if (pack.themes.length > 6) themeNames += "\u2026";
  return {
    type: "Card",
    key: "pack_" + pack.id,
    children: [{
      type: "Column",
      padding: 14,
      gap: 8,
      children: [
        { type: "Text", text: pack.name, style: "h3" },
        {
          type: "Text",
          text: (es ? (pack.themes.length + " temas") : (pack.themes.length + " themes")) +
            (themeNames ? " \u2014 " + themeNames : ""),
          style: "caption",
          color: "muted",
        },
        {
          type: "Row",
          gap: 8,
          children: [
            {
              type: "ElevatedButton",
              icon: "download",
              labelText: es ? "Instalar" : "Install",
              labelTextEn: "Install",
              onPressed: { go: { installPlugin: { repo: pack.repo } } },
            },
            {
              type: "ElevatedButton",
              icon: "palette",
              labelText: es ? "Abrir y aplicar" : "Open & apply",
              labelTextEn: "Open & apply",
              onPressed: { go: { plugin: { repo: pack.repo } } },
            },
          ],
        },
      ],
    }],
  };
}

function themesBody(es) {
  var kids = [
    { type: "Text", text: es ? "Temas Susejing" : "Susejing Themes", style: "title" },
    {
      type: "Text",
      text: es
        ? "1) Instala el pack si aun no lo tienes. 2) Toca Abrir y aplicar y elige el tema. Se aplica a toda la app (tambien en Ajustes > Apariencia)."
        : "1) Install the pack if needed. 2) Tap Open & apply and pick a theme. It applies to the whole app (also Settings > Appearance).",
      style: "body",
      color: "muted",
    },
  ];
  for (var i = 0; i < THEME_PACKS.length; i++) {
    kids.push(packCard(THEME_PACKS[i], es));
  }
  return { type: "Column", padding: 16, gap: 12, children: kids };
}

function exploreBody(es) {
  return {
    type: "Column",
    padding: 16,
    gap: 12,
    children: [
      { type: "Text", text: es ? "Explorar" : "Explore", style: "title" },
      {
        type: "Text",
        text: es
          ? "La galeria de imagenes se restaurara en una proxima actualizacion. Mientras tanto usa la pestana Temas."
          : "The image gallery will return in a later update. Meanwhile use the Themes tab.",
        style: "body",
        color: "muted",
      },
    ],
  };
}

export async function screen(ctx) {
  var es = isEs(ctx && ctx.lang);
  var state = (ctx && ctx.state) || {};
  var tab = state.tab || "temas";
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
        labelText: es ? "Cerrar" : "Close",
        onPressed: { close: true },
      },
    },
    body: {
      type: "Column",
      children: [
        {
          type: "TabBar",
          value: tab,
          tabs: [
            { id: "temas", label: es ? "Temas" : "Themes" },
            { id: "explorar", label: es ? "Explorar" : "Explore" },
          ],
          onChanged: { action: "setTab" },
        },
        {
          type: "Expanded",
          child: {
            type: "SingleChildScrollView",
            children: [tab === "temas" ? themesBody(es) : exploreBody(es)],
          },
        },
      ],
    },
  };
}

export async function screenEvent(ctx) {
  var name = ctx && ctx.name;
  var state = (ctx && ctx.state) || {};
  if (name === "open") return { state: { tab: "temas" } };
  if (name === "setTab") {
    var v = (ctx.value !== undefined && ctx.value !== null) ? ctx.value : (ctx.args && ctx.args.value);
    return { state: Object.assign({}, state, { tab: v || "temas" }) };
  }
  return null;
}
