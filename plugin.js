// Susejing Gallery v0.8.3
// apiVersion 20: go.installPlugin (19) + go.plugin (20)
// Abrir pack con pantalla de aplicar; si no tiene screen, solo instalar + Apariencia

const THEME_PACKS = [
  {
    repo: "Susejing/Susejing-Themes",
    id: "susejing-themes",
    name: "Susejing Themes",
    count: 4,
    blurb: "Noche, Sakura, Cian, Ascua",
    hasScreen: true,
  },
  {
    repo: "Susejing/Susejing-Themes-BG",
    id: "susejing-themes-bg",
    name: "Susejing Fondos",
    count: 8,
    blurb: "Ninja, NTE, Campo Dorado, ZZZ Calle...",
    hasScreen: true,
  },
  {
    repo: "Susejing/Susejing-Themes-DAL",
    id: "susejing-themes-dal",
    name: "Susejing DAL",
    count: 8,
    blurb: "Kurumi, Miku, Majikoi",
    hasScreen: true,
  },
  {
    repo: "Susejing/Susejing-Theme",
    id: "theme-susejlegend",
    name: "SusejLegend",
    count: 1,
    blurb: "Tema oficial SusejLegend",
    hasScreen: true,
  },
  {
    repo: "Susejing/Susejing-Themes-Sakura",
    id: "susejing-themes-sakura",
    name: "Sakura no Uta 1",
    count: 8,
    blurb: "Maids, luna, cerezos",
    hasScreen: false,
  },
  {
    repo: "Susejing/Susejing-Themes-Sakura-2",
    id: "susejing-themes-sakura-2",
    name: "Sakura no Uta 2",
    count: 8,
    blurb: "Noche, paraguas, mural",
    hasScreen: false,
  },
  {
    repo: "Susejing/Susejing-Themes-ZZZ",
    id: "susejing-themes-zzz",
    name: "ZZZ Parte 1",
    count: 8,
    blurb: "Jane, Nicole, Miyabi, Anby...",
    hasScreen: false,
  },
  {
    repo: "Susejing/Susejing-Themes-ZZZ-2",
    id: "susejing-themes-zzz-2",
    name: "ZZZ Parte 2",
    count: 8,
    blurb: "Gentle House, Belle, Bangboo...",
    hasScreen: false,
  },
  {
    repo: "Susejing/Susejing-Themes-ZZZ-3",
    id: "susejing-themes-zzz-3",
    name: "ZZZ Parte 3",
    count: 8,
    blurb: "Vampire, Ellen Maid, Halloween...",
    hasScreen: false,
  },
  {
    repo: "Susejing/Susejing-Themes-ZZZ-4",
    id: "susejing-themes-zzz-4",
    name: "ZZZ Parte 4",
    count: 8,
    blurb: "Anby, Jane Leather, Pink Room...",
    hasScreen: false,
  },
  {
    repo: "Susejing/Susejing-Themes-ZZZ-5",
    id: "susejing-themes-zzz-5",
    name: "ZZZ Parte 5",
    count: 8,
    blurb: "Arcade, Movie Night, Couch...",
    hasScreen: false,
  },
];

function packCard(pack) {
  var buttons = [
    {
      type: "ElevatedButton",
      key: "install_" + pack.id,
      labelText: "Instalar pack",
      labelTextEn: "Install pack",
      onPressed: { go: { installPlugin: { repo: pack.repo } } },
    },
  ];

  if (pack.hasScreen) {
    buttons.push({
      type: "ElevatedButton",
      key: "open_" + pack.id,
      labelText: "Abrir y aplicar",
      labelTextEn: "Open and apply",
      onPressed: { go: { plugin: { repo: pack.repo } } },
    });
  } else {
    buttons.push({
      type: "Text",
      text: "Sin pantalla de aplicar: usa Ajustes > Apariencia tras instalar.",
      style: "caption",
      color: "muted",
    });
  }

  return {
    type: "Card",
    key: "pack_" + pack.id,
    children: [
      {
        type: "Column",
        padding: 14,
        gap: 8,
        children: [
          { type: "Text", text: pack.name, style: "h3" },
          {
            type: "Text",
            text: pack.count + " temas \u00b7 " + pack.blurb,
            style: "caption",
            color: "muted",
          },
        ].concat(buttons),
      },
    ],
  };
}

export async function screen() {
  var kids = [
    { type: "Text", text: "Temas Susejing", style: "title" },
    {
      type: "Text",
      text: "Instalar abre la hoja de Kino. Abrir y aplicar entra al pack para tocar Aplicar tema. Si el pack ya esta instalado, Instalar solo avisa.",
      style: "body",
      color: "muted",
    },
    {
      type: "Text",
      text: "Con pantalla de aplicar (recomendado)",
      style: "h3",
    },
  ];

  var i;
  for (i = 0; i < THEME_PACKS.length; i++) {
    if (THEME_PACKS[i].hasScreen) kids.push(packCard(THEME_PACKS[i]));
  }

  kids.push({
    type: "Text",
    text: "Solo instalar (aplicar en Apariencia)",
    style: "h3",
  });

  for (i = 0; i < THEME_PACKS.length; i++) {
    if (!THEME_PACKS[i].hasScreen) kids.push(packCard(THEME_PACKS[i]));
  }

  return {
    type: "SingleChildScrollView",
    children: [
      {
        type: "Column",
        padding: 16,
        gap: 12,
        children: kids,
      },
    ],
  };
}

export async function screenEvent(ctx) {
  if (ctx && ctx.name === "open") return { state: {} };
  return null;
}
