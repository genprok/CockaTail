// Swedish content for every recipe, keyed by drink id (same order as
// RAW_DRINKS in drinks.js). Ingredient/step arrays must line up 1:1 with
// the English arrays — only the text is translated, not the structure.

export const TRANSLATIONS_SV = {
  0: {
    name: "Old Fashioned",
    desc: "Whisky, socker, bitter — måttet alla andra drinkar mäts mot.",
    ingredients: ["bourbon eller rye whisky", "sockerlag", "Angostura bitter", "apelsinskal, till garnering"],
    steps: [
      "Häll whisky, sockerlag och bitter i ett blandarglas med is.",
      "Rör 20–30 sekunder tills det är riktigt kallt.",
      "Sila över en stor isbit i ett rocks-glas.",
      "Pressa ut oljorna ur apelsinskalet över drinken och lägg i det.",
    ],
  },
  1: {
    name: "Negroni",
    desc: "Lika delar gin, Campari och söt vermouth. Bitter, ljus, obrådskande.",
    ingredients: ["gin", "Campari", "söt vermouth", "apelsinskal, till garnering"],
    steps: [
      "Blanda gin, Campari och vermouth i ett blandarglas med is.",
      "Rör 20–30 sekunder.",
      "Sila över i ett rocks-glas med ny is.",
      "Garnera med ett apelsinskal.",
    ],
  },
  2: {
    name: "Daiquiri",
    desc: "Vit rom, lime, socker. Tre ingredienser, ingen plats att gömma sig.",
    ingredients: ["vit rom", "färsk limejuice", "sockerlag"],
    steps: [
      "Skaka alla ingredienser hårt med is.",
      "Dubbelsila i ett kylt coupeglas.",
      "Ingen garnering, eller en limeskiva om du vill.",
    ],
  },
  3: {
    name: "Whiskey Sour",
    desc: "Bourbon, citron, socker och en aning äggvita för ett silkigt skum.",
    ingredients: ["bourbon", "färsk citronjuice", "sockerlag", "äggvita (valfritt)"],
    steps: [
      "Torrskaka alla ingredienser utan is i 15 sekunder.",
      "Tillsätt is och skaka igen tills det är kallt.",
      "Sila över is i ett rocks-glas, eller upp i ett coupeglas.",
      "Garnera med en körsbär och apelsinskal.",
    ],
  },
  4: {
    name: "Margarita",
    desc: "Blanco tequila, lime, apelsinlikör — saltkanten gör sitt tysta jobb.",
    ingredients: ["blanco tequila", "färsk limejuice", "apelsinlikör (Cointreau)"],
    steps: [
      "Salta halva kanten på ett rocks-glas, om du vill.",
      "Skaka alla ingredienser med is.",
      "Sila över ny is.",
      "Garnera med en limeskiva.",
    ],
  },
  5: {
    name: "Manhattan",
    desc: "Rye, söt vermouth, bitter. New Yorks svar innan någon ens frågade.",
    ingredients: ["rye whisky", "söt vermouth", "Angostura bitter", "cocktailbär, till garnering"],
    steps: [
      "Rör whisky, vermouth och bitter med is.",
      "Rör 20–30 sekunder tills det är riktigt kallt.",
      "Sila i ett kylt coupeglas.",
      "Garnera med ett cocktailbär.",
    ],
  },
  6: {
    name: "Martini",
    desc: "Gin och torr vermouth, rörd kall. Proportionen är din att försvara.",
    ingredients: ["gin", "torr vermouth", "citronskal eller oliv, till garnering"],
    steps: [
      "Rör gin och vermouth med gott om is.",
      "Rör 20–30 sekunder tills det är mycket kallt.",
      "Sila i ett kylt martiniglas.",
      "Garnera med ett citronskal eller en oliv.",
    ],
  },
  7: {
    name: "Mojito",
    desc: "Mynta, lime och rom, toppad lång med sodavatten. En verandadrink rakt igenom.",
    ingredients: ["vit rom", "färsk limejuice", "sockerlag", "myntablad", "sodavatten"],
    steps: [
      "Mosa försiktigt myntablad med sockerlag i ett highball-glas.",
      "Tillsätt rom och limejuice, fyll med krossad is.",
      "Toppa med sodavatten och rör om en gång.",
      "Garnera med en myntakvist.",
    ],
  },
  8: {
    name: "Aviation",
    desc: "Gin, maraschino, citron och en försiktig skvätt crème de violette för den himmelsblå färgen.",
    ingredients: ["gin", "maraschinolikör", "färsk citronjuice", "crème de violette"],
    steps: [
      "Skaka alla ingredienser med is.",
      "Sila i ett kylt coupeglas.",
      "Garnera med ett cocktailbär.",
    ],
  },
  9: {
    name: "Last Word",
    desc: "Gin, grön Chartreuse, maraschino, lime — fyra lika delar, noll kompromisser.",
    ingredients: ["gin", "grön Chartreuse", "maraschinolikör", "färsk limejuice"],
    steps: [
      "Skaka alla ingredienser hårt med is.",
      "Dubbelsila i ett kylt coupeglas.",
      "Ingen garnering behövs.",
    ],
  },
  10: {
    name: "Paper Plane",
    desc: "Bourbon, Aperol, Amaro Nonino, citron. Modern klassiker, logik i lika delar.",
    ingredients: ["bourbon", "Aperol", "Amaro Nonino", "färsk citronjuice"],
    steps: [
      "Skaka alla ingredienser med is.",
      "Dubbelsila i ett kylt coupeglas.",
      "Ingen garnering behövs.",
    ],
  },
  11: {
    name: "Penicillin",
    desc: "Blended scotch, honung-ingefära, citron, toppad med en rökig torv.",
    ingredients: ["blended scotch whisky", "färsk citronjuice", "honung-ingefärslag", "Islay scotch, flottörad"],
    steps: [
      "Skaka blended scotch, citron och honung-ingefärslag med is.",
      "Sila över ny is i ett rocks-glas.",
      "Flottera Islay-scotchen ovanpå.",
      "Garnera med kanderad ingefära.",
    ],
  },
  12: {
    name: "Sazerac",
    desc: "Rye och Peychaud's, sköljd med absint. New Orleans, rörd inte skakad.",
    ingredients: ["rye whisky", "sockerlag", "Peychaud's bitter", "absint, sköljning"],
    steps: [
      "Kyl ett rocks-glas, skölj det sedan med absint och häll ut överskottet.",
      "Rör rye, sockerlag och bitter med is.",
      "Sila i det förberedda glaset, utan is.",
      "Vrid ett citronskal över drinken och släng det.",
    ],
  },
  13: {
    name: "Boulevardier",
    desc: "En Negroni med bourbon i ginens ställe. Djupare, långsammare, fortfarande bitter.",
    ingredients: ["bourbon eller rye", "Campari", "söt vermouth"],
    steps: [
      "Rör alla ingredienser med is.",
      "Sila över ny is i ett rocks-glas.",
      "Garnera med ett apelsinskal.",
    ],
  },
  14: {
    name: "Corpse Reviver No. 2",
    desc: "Gin, Cointreau, Lillet, citron och en aning absint. Bedrägligt lätt att dricka.",
    ingredients: ["gin", "Cointreau", "Lillet Blanc", "färsk citronjuice", "absint"],
    steps: [
      "Skaka alla ingredienser med is.",
      "Dubbelsila i ett kylt coupeglas.",
      "Ingen garnering, eller en citronskal.",
    ],
  },
  15: {
    name: "Bee's Knees",
    desc: "Förbudstidens lösning på skarp gin: honung och citron jämnar ut allt.",
    ingredients: ["gin", "färsk citronjuice", "honungslag"],
    steps: [
      "Skaka alla ingredienser med is.",
      "Sila i ett kylt coupeglas.",
      "Garnera med ett citronskal.",
    ],
  },
  16: {
    name: "Clover Club",
    desc: "Gin, citron, hallon och äggvita skakat till ett torrt rosa skum.",
    ingredients: ["gin", "färsk citronjuice", "hallonlag", "äggvita"],
    steps: [
      "Torrskaka alla ingredienser utan is i 15 sekunder.",
      "Tillsätt is och skaka igen tills det är kallt.",
      "Dubbelsila i ett kylt coupeglas.",
      "Garnera med färska hallon.",
    ],
  },
  17: {
    name: "French 75",
    desc: "Gin sour förlängd med champagne. Högljudd på bästa sätt.",
    ingredients: ["gin", "färsk citronjuice", "sockerlag", "champagne"],
    steps: [
      "Skaka gin, citron och sockerlag med is.",
      "Sila i en kyld flûte.",
      "Toppa med champagne.",
      "Garnera med ett citronskal.",
    ],
  },
  18: {
    name: "Mai Tai",
    desc: "Två sorters rom, apelsincuraçao, orgeat, lime. Tiki gjord med rakt ansikte.",
    ingredients: ["lagrad rom", "mörk rom", "apelsincuraçao", "orgeat", "färsk limejuice"],
    steps: [
      "Skaka alla ingredienser med krossad is.",
      "Häll osilad i ett rocks-glas.",
      "Garnera med mynta och det urpressade limeskalet.",
    ],
  },
  19: {
    name: "Piña Colada",
    desc: "Vit rom, kokos, ananas. Mixad kall, borta snabbt.",
    ingredients: ["vit rom", "kokosgrädde", "ananasjuice"],
    steps: [
      "Mixa alla ingredienser med en kopp is tills slätt.",
      "Häll upp i ett hurricaneglas.",
      "Garnera med en ananasbit och ett körsbär.",
    ],
  },
  20: {
    name: "Dark 'n' Stormy",
    desc: "Mörk rom och ingefärsöl på is. Byggd, inte skakad, med flit.",
    ingredients: ["mörk rom", "färsk limejuice", "ingefärsöl"],
    steps: [
      "Fyll ett highball-glas med is.",
      "Tillsätt limejuice, toppa sedan med ingefärsöl.",
      "Flottera den mörka rommen ovanpå.",
      "Garnera med en limeklyfta.",
    ],
  },
  21: {
    name: "Moscow Mule",
    desc: "Vodka, lime, ingefärsöl — serveras så kall att muggen immar.",
    ingredients: ["vodka", "färsk limejuice", "ingefärsöl"],
    steps: [
      "Fyll en kopparmugg med is.",
      "Tillsätt vodka och limejuice, toppa med ingefärsöl.",
      "Rör om en gång.",
      "Garnera med en limeskiva.",
    ],
  },
  22: {
    name: "Tom Collins",
    desc: "En gin sour förlängd med sodavatten. Hög, enkel, gjord för en varm eftermiddag.",
    ingredients: ["gin", "färsk citronjuice", "sockerlag", "sodavatten"],
    steps: [
      "Skaka gin, citron och sockerlag med is.",
      "Sila över ny is i ett collins-glas.",
      "Toppa med sodavatten och rör om en gång.",
      "Garnera med en citronskiva och ett körsbär.",
    ],
  },
  23: {
    name: "White Lady",
    desc: "Gin, apelsinlikör, citron. Sidecarens kallare, ginframhävda kusin.",
    ingredients: ["gin", "Cointreau", "färsk citronjuice"],
    steps: [
      "Skaka alla ingredienser med is.",
      "Dubbelsila i ett kylt coupeglas.",
      "Ingen garnering behövs.",
    ],
  },
  24: {
    name: "Vieux Carré",
    desc: "Rye, cognac, vermouth, två sorters bitter, en sköljning Bénédictine. New Orleans i sin helhet.",
    ingredients: ["rye whisky", "cognac", "söt vermouth", "Peychaud's bitter", "Angostura bitter", "Bénédictine"],
    steps: [
      "Rör alla ingredienser med is.",
      "Sila över ny is i ett rocks-glas.",
      "Garnera med ett citronskal.",
    ],
  },
  25: {
    name: "Jungle Bird",
    desc: "Mörk rom och Campari med ananas och lime. Bitter-tropiskt, utan ursäkt.",
    ingredients: ["mörk rom", "Campari", "ananasjuice", "färsk limejuice", "sockerlag"],
    steps: [
      "Skaka alla ingredienser med is.",
      "Sila över ny is i ett rocks-glas.",
      "Garnera med en ananasbit.",
    ],
  },
  26: {
    name: "Espresso Martini",
    desc: "Vodka, färsk espresso, kaffelikör. Hårt skakad för skummet.",
    ingredients: ["vodka", "nybryggd espresso", "kaffelikör", "sockerlag"],
    steps: [
      "Skaka alla ingredienser mycket hårt med is, för att bygga skum.",
      "Dubbelsila i ett kylt coupeglas.",
      "Garnera med tre kaffebönor.",
    ],
  },
  27: {
    name: "Amaretto Sour",
    desc: "Amaretto som basspriten, skärpt med citron och äggvita.",
    ingredients: ["amaretto", "färsk citronjuice", "sockerlag", "äggvita (valfritt)"],
    steps: [
      "Torrskaka alla ingredienser utan is i 15 sekunder.",
      "Tillsätt is och skaka igen tills det är kallt.",
      "Sila över ny is.",
      "Garnera med ett cocktailbär.",
    ],
  },
  28: {
    name: "Gimlet",
    desc: "Gin, lime, socker. En flottans botemedel mot skörbjugg som blev en klassiker.",
    ingredients: ["gin", "färsk limejuice", "sockerlag"],
    steps: [
      "Skaka alla ingredienser med is.",
      "Sila i ett kylt coupeglas.",
      "Garnera med en limeskiva.",
    ],
  },
  29: {
    name: "Sidecar",
    desc: "Cognac, apelsinlikör, citron. Sockerkant valfri, diskussion obligatorisk.",
    ingredients: ["cognac", "Cointreau", "färsk citronjuice"],
    steps: [
      "Sockra kanten på ett coupeglas, om du vill.",
      "Skaka alla ingredienser med is.",
      "Sila i det förberedda glaset.",
      "Ingen garnering behövs.",
    ],
  },
  30: {
    name: "Bramble",
    desc: "Gin sour över krossad is, genomdränkt med björnbärslikör.",
    ingredients: ["gin", "färsk citronjuice", "sockerlag", "crème de mûre, dryppad"],
    steps: [
      "Skaka gin, citron och sockerlag med is.",
      "Häll över krossad is i ett rocks-glas.",
      "Droppa crème de mûre över toppen så den sipprar igenom.",
      "Garnera med ett björnbär.",
    ],
  },
  31: {
    name: "Hemingway Daiquiri",
    desc: "En torr daiquiri med grapefrukt och maraschino i sockrets ställe.",
    ingredients: ["vit rom", "färsk limejuice", "färsk grapefruktjuice", "maraschinolikör"],
    steps: [
      "Skaka alla ingredienser med is.",
      "Dubbelsila i ett kylt coupeglas.",
      "Ingen garnering behövs.",
    ],
  },
};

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

// Returns a copy of `drink` with its user-facing text swapped to Swedish
// when lang === "sv". Falls back to the English fields for anything
// missing from TRANSLATIONS_SV, so the app never renders blank text.
export function localizeDrink(drink, lang) {
  if (lang !== "sv") return drink;
  const sv = TRANSLATIONS_SV[drink.id];
  if (!sv) return drink;

  return {
    ...drink,
    name: sv.name || drink.name,
    desc: sv.desc || drink.desc,
    ingredients: drink.ingredients.map((ing, i) => ({
      ...ing,
      name: sv.ingredients?.[i] || ing.name,
    })),
    steps: sv.steps?.length === drink.steps.length ? sv.steps : drink.steps,
  };
}

export function localizeLabel(map, value, lang) {
  if (lang !== "sv") return value;
  return map[value] || value;
}
