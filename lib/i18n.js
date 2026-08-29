export const STRINGS = {
  en: {
    eyebrow: "Back Bar / No. 01",
    titlePrefix: "Cocka",
    titleEm: "Tail",
    subtitle:
      "Thirty-two recipes, built the way a bar actually builds them — full pours, ratios, and method. No stories, just the ticket.",
    searchPlaceholder: "Search by name or ingredient…",
    surpriseMe: "🎲 Surprise me",
    resultsOf: (a, b) => `${a} of ${b} recipes`,
    base: "Base",
    method: "Method",
    favorites: "★ Favorites",
    emptyState: "No recipes match that search. Try a different spirit or ingredient.",
    theBuild: "The Build",
    ingredients: "Ingredients",
    methodLabel: "Method",
    glass: "glass",
    ingredientsCount: (n) => `${n} ingredients`,
    copyRecipe: "Copy recipe",
    copied: "Copied ✓",
    close: "CLOSE ✕",
    footer: "© {year} NoJuo, LLC · CockaTail · BUILT ON REQUEST · MEASURE TWICE, POUR ONCE",
  },
  sv: {
    eyebrow: "Baren / Nr. 01",
    titlePrefix: "Cocka",
    titleEm: "Tail",
    subtitle:
      "Trettiotvå recept, gjorda som en bartender faktiskt gör dem — fulla mått, proportioner och metod. Inga historier, bara receptet.",
    searchPlaceholder: "Sök på namn eller ingrediens…",
    surpriseMe: "🎲 Överraska mig",
    resultsOf: (a, b) => `${a} av ${b} recept`,
    base: "Bas",
    method: "Metod",
    favorites: "★ Favoriter",
    emptyState: "Inga recept matchar sökningen. Prova en annan sprit eller ingrediens.",
    theBuild: "Uppbyggnaden",
    ingredients: "Ingredienser",
    methodLabel: "Metod",
    glass: "glas",
    ingredientsCount: (n) => `${n} ingredienser`,
    copyRecipe: "Kopiera recept",
    copied: "Kopierat ✓",
    close: "STÄNG ✕",
    footer: "© {year} NoJuo, LLC · CockaTail · GJORD PÅ BESTÄLLNING · MÄT TVÅ GÅNGER, HÄLL EN GÅNG",
  },
};

export const LANGUAGES = [
  { code: "en", label: "EN" },
  { code: "sv", label: "SV" },
];

export function t(lang, key, ...args) {
  const value = (STRINGS[lang] || STRINGS.en)[key];
  return typeof value === "function" ? value(...args) : value;
}
