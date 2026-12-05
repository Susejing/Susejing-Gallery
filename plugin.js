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
