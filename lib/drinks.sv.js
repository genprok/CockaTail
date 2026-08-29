// Static UI label maps for Swedish. Per-drink content (name, description,
// ingredients, steps) lives in content/sv/*.md instead — see lib/content.js.

export const TYPE_LABEL_SV = {
  spirit: "Bassprit",
  modifier: "Modifierare",
  citrus: "Citrus",
  sweet: "Sötning",
  topper: "Toppning",
  other: "Övrigt",
};

export const BASE_LABEL_SV = {
  Whiskey: "Whisky",
  Gin: "Gin",
  Rum: "Rom",
  Tequila: "Tequila",
  Vodka: "Vodka",
  Other: "Övrigt",
  All: "Alla",
};

export const METHOD_LABEL_SV = {
  Stirred: "Rörd",
  Shaken: "Skakad",
  Built: "Byggd",
  Blended: "Mixad",
  All: "Alla",
};

export const GLASS_LABEL_SV = {
  Rocks: "Rocks",
  Coupe: "Coupe",
  Martini: "Martini",
  Highball: "Highball",
  Flute: "Flûte",
  Hurricane: "Hurricane",
  "Copper Mug": "Kopparmugg",
  Collins: "Collins",
};

export function localizeLabel(map, value, lang) {
  if (lang !== "sv") return value;
  return map[value] || value;
}
