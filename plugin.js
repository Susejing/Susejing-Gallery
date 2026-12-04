// Susejing Gallery v0.9.0 TEST 10k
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

export async function screen({ state, lang }) {
  var isEs = lang !== "en";
  return {
    type: "SingleChildScrollView",
    children: [{
      type: "Column",
      padding: 16,
      gap: 12,
      children: [
        { type: "Text", text: "Susejing Gallery 0.9.0", style: "title" },
        { type: "Text", text: isEs ? "Restaurando galeria completa..." : "Restoring full gallery...", style: "body", color: "muted" },
        { type: "Text", text: "Fuentes Safe: Safebooru, Konachan, Wallhaven, Anime-Pictures", style: "caption" },
        { type: "Text", text: "Fuentes 18+: Yande.re, Konachan, Danbooru, Gelbooru, Rule34", style: "caption" },
      ]
    }]
  };
}

export async function screenEvent() { return null; }
