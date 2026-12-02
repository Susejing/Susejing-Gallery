// Susejing Gallery v0.8.2
// UI simple y estable: lista de packs de temas (instalar / abrir y aplicar)

const THEME_PACKS = [
  {
    repo: "Susejing/Susejing-Themes",
    id: "susejing-themes",
    name: "Susejing Themes",
    count: 4,
    blurb: "Noche, Sakura, Cian, Ascua",
  },
  {
    repo: "Susejing/Susejing-Themes-BG",
    id: "susejing-themes-bg",
    name: "Susejing Fondos",
    count: 8,
    blurb: "Ninja, NTE, Campo Dorado, ZZZ Calle...",
  },
  {
    repo: "Susejing/Susejing-Themes-DAL",
    id: "susejing-themes-dal",
    name: "Susejing DAL",
    count: 8,
    blurb: "Kurumi, Miku, Majikoi",
  },
  {
    repo: "Susejing/Susejing-Themes-Sakura",
    id: "susejing-themes-sakura",
    name: "Sakura no Uta 1",
    count: 8,
    blurb: "Maids, luna, cerezos",
  },
  {
    repo: "Susejing/Susejing-Themes-Sakura-2",
    id: "susejing-themes-sakura-2",
    name: "Sakura no Uta 2",
    count: 8,
    blurb: "Noche, paraguas, mural",
  },
  {
    repo: "Susejing/Susejing-Themes-ZZZ",
    id: "susejing-themes-zzz",
    name: "ZZZ Parte 1",
    count: 8,
    blurb: "Jane, Nicole, Miyabi, Anby...",
  },
  {
    repo: "Susejing/Susejing-Themes-ZZZ-2",
    id: "susejing-themes-zzz-2",
    name: "ZZZ Parte 2",
    count: 8,
    blurb: "Gentle House, Belle, Bangboo...",
  },
  {
    repo: "Susejing/Susejing-Themes-ZZZ-3",
    id: "susejing-themes-zzz-3",
    name: "ZZZ Parte 3",
    count: 8,
    blurb: "Vampire, Ellen Maid, Halloween...",
  },
  {
    repo: "Susejing/Susejing-Themes-ZZZ-4",
    id: "susejing-themes-zzz-4",
    name: "ZZZ Parte 4",
    count: 8,
    blurb: "Anby, Jane Leather, Pink Room...",
  },
  {
    repo: "Susejing/Susejing-Themes-ZZZ-5",
    id: "susejing-themes-zzz-5",
    name: "ZZZ Parte 5",
    count: 8,
    blurb: "Arcade, Movie Night, Couch...",
  },
  {
    repo: "Susejing/Susejing-Theme",
    id: "theme-susejlegend",
    name: "SusejLegend",
    count: 1,
    blurb: "Tema oficial SusejLegend",
  },
];

function packCard(pack) {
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
          {
            type: "ElevatedButton",
            labelText: "Instalar pack",
            labelTextEn: "Install pack",
            onPressed: { go: { installPlugin: { repo: pack.repo } } },
          },
          {
            type: "ElevatedButton",
            labelText: "Abrir y aplicar",
            labelTextEn: "Open and apply",
            onPressed: { go: { plugin: { repo: pack.repo } } },
          },
        ],
      },
    ],
  };
}

export async function screen() {
  var kids = [
    {
      type: "Text",
      text: "Temas Susejing",
      style: "title",
    },
    {
      type: "Text",
      text: "1) Instala el pack. 2) Toca Abrir y aplicar. 3) Elige el tema. Tambien en Ajustes > Apariencia.",
      style: "body",
      color: "muted",
    },
  ];
  for (var i = 0; i < THEME_PACKS.length; i++) {
    kids.push(packCard(THEME_PACKS[i]));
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
  if (ctx && ctx.name === "open") {
    return { state: {} };
  }
  return null;
}
