// Full recipe data for CockaTail.
// oz: numeric volume used to draw the build bar. null = not measured by
// volume (a dash, a rinse, a garnish) and is excluded from the bar.

export const TYPE_COLOR = {
  spirit: "var(--c-spirit)",
  modifier: "var(--c-modifier)",
  citrus: "var(--c-citrus)",
  sweet: "var(--c-sweet)",
  topper: "var(--c-topper)",
  other: "var(--c-other)",
};

export const TYPE_LABEL = {
  spirit: "Base spirit",
  modifier: "Modifier",
  citrus: "Citrus",
  sweet: "Sweetener",
  topper: "Topper",
  other: "Other",
};

const RAW_DRINKS = [
  {
    name: "Old Fashioned", base: "Whiskey", method: "Stirred", glass: "Rocks",
    desc: "Whiskey, sugar, bitters — the ratio every other cocktail is measured against.",
    ingredients: [
      { amt: "2 oz", name: "bourbon or rye whiskey", type: "spirit", oz: 2 },
      { amt: "1/4 oz", name: "simple syrup", type: "sweet", oz: 0.25 },
      { amt: "2 dash", name: "Angostura bitters", type: "other", oz: null },
      { amt: "1", name: "orange peel, for garnish", type: "other", oz: null },
    ],
    steps: [
      "Add whiskey, syrup, and bitters to a mixing glass with ice.",
      "Stir 20–30 seconds until well-chilled.",
      "Strain over a large ice cube in a rocks glass.",
      "Express orange peel oils over the top and drop in.",
    ],
  },
  {
    name: "Negroni", base: "Gin", method: "Stirred", glass: "Rocks",
    desc: "Equal parts gin, Campari, and sweet vermouth. Bitter, bright, unhurried.",
    ingredients: [
      { amt: "1 oz", name: "gin", type: "spirit", oz: 1 },
      { amt: "1 oz", name: "Campari", type: "modifier", oz: 1 },
      { amt: "1 oz", name: "sweet vermouth", type: "modifier", oz: 1 },
      { amt: "1", name: "orange peel, for garnish", type: "other", oz: null },
    ],
    steps: [
      "Combine gin, Campari, and vermouth in a mixing glass with ice.",
      "Stir 20–30 seconds.",
      "Strain into a rocks glass over fresh ice.",
      "Garnish with an orange peel.",
    ],
  },
  {
    name: "Daiquiri", base: "Rum", method: "Shaken", glass: "Coupe",
    desc: "White rum, lime, sugar. Three ingredients, no room to hide.",
    ingredients: [
      { amt: "2 oz", name: "white rum", type: "spirit", oz: 2 },
      { amt: "1 oz", name: "lime juice, fresh", type: "citrus", oz: 1 },
      { amt: "3/4 oz", name: "simple syrup", type: "sweet", oz: 0.75 },
    ],
    steps: [
      "Shake all ingredients hard with ice.",
      "Double strain into a chilled coupe.",
      "No garnish, or a lime wheel if you want one.",
    ],
  },
  {
    name: "Whiskey Sour", base: "Whiskey", method: "Shaken", glass: "Rocks",
    desc: "Bourbon, lemon, sugar, and a whisper of egg white for a silky head.",
    ingredients: [
      { amt: "2 oz", name: "bourbon", type: "spirit", oz: 2 },
      { amt: "3/4 oz", name: "lemon juice, fresh", type: "citrus", oz: 0.75 },
      { amt: "3/4 oz", name: "simple syrup", type: "sweet", oz: 0.75 },
      { amt: "1/2 oz", name: "egg white (optional)", type: "other", oz: 0.5 },
    ],
    steps: [
      "Dry shake all ingredients without ice for 15 seconds.",
      "Add ice and shake again until cold.",
      "Strain over ice in a rocks glass, or up into a coupe.",
      "Garnish with a cherry and orange peel.",
    ],
  },
  {
    name: "Margarita", base: "Tequila", method: "Shaken", glass: "Rocks",
    desc: "Blanco tequila, lime, orange liqueur — salt rim doing its quiet work.",
    ingredients: [
      { amt: "2 oz", name: "blanco tequila", type: "spirit", oz: 2 },
      { amt: "1 oz", name: "lime juice, fresh", type: "citrus", oz: 1 },
      { amt: "1 oz", name: "orange liqueur (Cointreau)", type: "modifier", oz: 1 },
    ],
    steps: [
      "Salt half the rim of a rocks glass, if using.",
      "Shake all ingredients with ice.",
      "Strain over fresh ice.",
      "Garnish with a lime wheel.",
    ],
  },
  {
    name: "Manhattan", base: "Whiskey", method: "Stirred", glass: "Coupe",
    desc: "Rye, sweet vermouth, bitters. New York's answer before anyone asked.",
    ingredients: [
      { amt: "2 oz", name: "rye whiskey", type: "spirit", oz: 2 },
      { amt: "1 oz", name: "sweet vermouth", type: "modifier", oz: 1 },
      { amt: "2 dash", name: "Angostura bitters", type: "other", oz: null },
      { amt: "1", name: "brandied cherry, for garnish", type: "other", oz: null },
    ],
    steps: [
      "Stir whiskey, vermouth, and bitters with ice.",
      "Stir 20–30 seconds until well-chilled.",
      "Strain into a chilled coupe.",
      "Garnish with a cherry.",
    ],
  },
  {
    name: "Martini", base: "Gin", method: "Stirred", glass: "Martini",
    desc: "Gin and dry vermouth, stirred cold. The ratio is yours to defend.",
    ingredients: [
      { amt: "2 1/2 oz", name: "gin", type: "spirit", oz: 2.5 },
      { amt: "1/2 oz", name: "dry vermouth", type: "modifier", oz: 0.5 },
      { amt: "1", name: "lemon twist or olive, for garnish", type: "other", oz: null },
    ],
    steps: [
      "Stir gin and vermouth with plenty of ice.",
      "Stir 20–30 seconds until very cold.",
      "Strain into a chilled martini glass.",
      "Garnish with a lemon twist or olive.",
    ],
  },
  {
    name: "Mojito", base: "Rum", method: "Built", glass: "Highball",
    desc: "Mint, lime, and rum, topped long with soda. A porch drink through and through.",
    ingredients: [
      { amt: "2 oz", name: "white rum", type: "spirit", oz: 2 },
      { amt: "3/4 oz", name: "lime juice, fresh", type: "citrus", oz: 0.75 },
      { amt: "3/4 oz", name: "simple syrup", type: "sweet", oz: 0.75 },
      { amt: "8–10", name: "mint leaves", type: "other", oz: null },
      { amt: "top", name: "soda water", type: "topper", oz: 2 },
    ],
    steps: [
      "Gently muddle mint leaves with simple syrup in a highball glass.",
      "Add rum and lime juice, fill with crushed ice.",
      "Top with soda water and stir once.",
      "Garnish with a mint sprig.",
    ],
  },
  {
    name: "Aviation", base: "Gin", method: "Shaken", glass: "Coupe",
    desc: "Gin, maraschino, lemon, and a shy pour of crème de violette for the sky-blue hue.",
    ingredients: [
      { amt: "2 oz", name: "gin", type: "spirit", oz: 2 },
      { amt: "1/2 oz", name: "maraschino liqueur", type: "modifier", oz: 0.5 },
      { amt: "1/2 oz", name: "lemon juice, fresh", type: "citrus", oz: 0.5 },
      { amt: "1/4 oz", name: "crème de violette", type: "modifier", oz: 0.25 },
    ],
    steps: [
      "Shake all ingredients with ice.",
      "Strain into a chilled coupe.",
      "Garnish with a brandied cherry.",
    ],
  },
  {
    name: "Last Word", base: "Gin", method: "Shaken", glass: "Coupe",
    desc: "Gin, green Chartreuse, maraschino, lime — four equal parts, zero compromise.",
    ingredients: [
      { amt: "3/4 oz", name: "gin", type: "spirit", oz: 0.75 },
      { amt: "3/4 oz", name: "green Chartreuse", type: "modifier", oz: 0.75 },
      { amt: "3/4 oz", name: "maraschino liqueur", type: "modifier", oz: 0.75 },
      { amt: "3/4 oz", name: "lime juice, fresh", type: "citrus", oz: 0.75 },
    ],
    steps: [
      "Shake all ingredients hard with ice.",
      "Double strain into a chilled coupe.",
      "No garnish needed.",
    ],
  },
  {
    name: "Paper Plane", base: "Whiskey", method: "Shaken", glass: "Coupe",
    desc: "Bourbon, Aperol, Amaro Nonino, lemon. Modern classic, equal-parts logic.",
    ingredients: [
      { amt: "3/4 oz", name: "bourbon", type: "spirit", oz: 0.75 },
      { amt: "3/4 oz", name: "Aperol", type: "modifier", oz: 0.75 },
      { amt: "3/4 oz", name: "Amaro Nonino", type: "modifier", oz: 0.75 },
      { amt: "3/4 oz", name: "lemon juice, fresh", type: "citrus", oz: 0.75 },
    ],
    steps: [
      "Shake all ingredients with ice.",
      "Double strain into a chilled coupe.",
      "No garnish needed.",
    ],
  },
  {
    name: "Penicillin", base: "Whiskey", method: "Shaken", glass: "Rocks",
    desc: "Blended scotch, honey-ginger, lemon, floated with a smoky peat.",
    ingredients: [
      { amt: "2 oz", name: "blended Scotch whisky", type: "spirit", oz: 2 },
      { amt: "3/4 oz", name: "lemon juice, fresh", type: "citrus", oz: 0.75 },
      { amt: "3/4 oz", name: "honey-ginger syrup", type: "sweet", oz: 0.75 },
      { amt: "1/4 oz", name: "Islay Scotch, floated", type: "spirit", oz: 0.25 },
    ],
    steps: [
      "Shake the blended Scotch, lemon, and honey-ginger syrup with ice.",
      "Strain over fresh ice in a rocks glass.",
      "Float the Islay Scotch on top.",
      "Garnish with candied ginger.",
    ],
  },
  {
    name: "Sazerac", base: "Whiskey", method: "Stirred", glass: "Rocks",
    desc: "Rye and Peychaud's, rinsed with absinthe. New Orleans, stirred not shaken.",
    ingredients: [
      { amt: "2 oz", name: "rye whiskey", type: "spirit", oz: 2 },
      { amt: "1/4 oz", name: "simple syrup", type: "sweet", oz: 0.25 },
      { amt: "3 dash", name: "Peychaud's bitters", type: "other", oz: null },
      { amt: "rinse", name: "absinthe", type: "other", oz: null },
    ],
    steps: [
      "Chill a rocks glass, then rinse it with absinthe and discard the excess.",
      "Stir rye, syrup, and bitters with ice.",
      "Strain into the prepared glass, no ice.",
      "Twist a lemon peel over the top and discard it.",
    ],
  },
  {
    name: "Boulevardier", base: "Whiskey", method: "Stirred", glass: "Rocks",
    desc: "A Negroni with bourbon standing in for gin. Deeper, slower, still bitter.",
    ingredients: [
      { amt: "1 1/2 oz", name: "bourbon or rye", type: "spirit", oz: 1.5 },
      { amt: "1 oz", name: "Campari", type: "modifier", oz: 1 },
      { amt: "1 oz", name: "sweet vermouth", type: "modifier", oz: 1 },
    ],
    steps: [
      "Stir all ingredients with ice.",
      "Strain over fresh ice in a rocks glass.",
      "Garnish with an orange peel.",
    ],
  },
  {
    name: "Corpse Reviver No. 2", base: "Gin", method: "Shaken", glass: "Coupe",
    desc: "Gin, Cointreau, Lillet, lemon, and a whisper of absinthe. Deceptively easy to drink.",
    ingredients: [
      { amt: "3/4 oz", name: "gin", type: "spirit", oz: 0.75 },
      { amt: "3/4 oz", name: "Cointreau", type: "modifier", oz: 0.75 },
      { amt: "3/4 oz", name: "Lillet Blanc", type: "modifier", oz: 0.75 },
      { amt: "3/4 oz", name: "lemon juice, fresh", type: "citrus", oz: 0.75 },
      { amt: "1 dash", name: "absinthe", type: "other", oz: null },
    ],
    steps: [
      "Shake all ingredients with ice.",
      "Double strain into a chilled coupe.",
      "No garnish, or a lemon twist.",
    ],
  },
  {
    name: "Bee's Knees", base: "Gin", method: "Shaken", glass: "Coupe",
    desc: "Prohibition-era fix for rough gin: honey and lemon smooth everything over.",
    ingredients: [
      { amt: "2 oz", name: "gin", type: "spirit", oz: 2 },
      { amt: "3/4 oz", name: "lemon juice, fresh", type: "citrus", oz: 0.75 },
      { amt: "3/4 oz", name: "honey syrup", type: "sweet", oz: 0.75 },
    ],
    steps: [
      "Shake all ingredients with ice.",
      "Strain into a chilled coupe.",
      "Garnish with a lemon twist.",
    ],
  },
  {
    name: "Clover Club", base: "Gin", method: "Shaken", glass: "Coupe",
    desc: "Gin, lemon, raspberry, and egg white shaken to a dry pink foam.",
    ingredients: [
      { amt: "2 oz", name: "gin", type: "spirit", oz: 2 },
      { amt: "3/4 oz", name: "lemon juice, fresh", type: "citrus", oz: 0.75 },
      { amt: "3/4 oz", name: "raspberry syrup", type: "sweet", oz: 0.75 },
      { amt: "1/2 oz", name: "egg white", type: "other", oz: 0.5 },
    ],
    steps: [
      "Dry shake all ingredients without ice for 15 seconds.",
      "Add ice and shake again until cold.",
      "Double strain into a chilled coupe.",
      "Garnish with fresh raspberries.",
    ],
  },
  {
    name: "French 75", base: "Gin", method: "Shaken", glass: "Flute",
    desc: "Gin sour lengthened with champagne. Loud in the best way.",
    ingredients: [
      { amt: "1 oz", name: "gin", type: "spirit", oz: 1 },
      { amt: "1/2 oz", name: "lemon juice, fresh", type: "citrus", oz: 0.5 },
      { amt: "1/2 oz", name: "simple syrup", type: "sweet", oz: 0.5 },
      { amt: "top", name: "champagne", type: "topper", oz: 2 },
    ],
    steps: [
      "Shake gin, lemon, and syrup with ice.",
      "Strain into a chilled flute.",
      "Top with champagne.",
      "Garnish with a lemon twist.",
    ],
  },
  {
    name: "Mai Tai", base: "Rum", method: "Shaken", glass: "Rocks",
    desc: "Two rums, orange curaçao, orgeat, lime. Tiki done with a straight face.",
    ingredients: [
      { amt: "1 oz", name: "aged rum", type: "spirit", oz: 1 },
      { amt: "1 oz", name: "dark rum", type: "spirit", oz: 1 },
      { amt: "1/2 oz", name: "orange curaçao", type: "modifier", oz: 0.5 },
      { amt: "1/2 oz", name: "orgeat", type: "sweet", oz: 0.5 },
      { amt: "1/2 oz", name: "lime juice, fresh", type: "citrus", oz: 0.5 },
    ],
    steps: [
      "Shake all ingredients with crushed ice.",
      "Pour unstrained into a rocks glass.",
      "Garnish with mint and a spent lime shell.",
    ],
  },
  {
    name: "Piña Colada", base: "Rum", method: "Blended", glass: "Hurricane",
    desc: "White rum, coconut, pineapple. Blended cold, gone fast.",
    ingredients: [
      { amt: "2 oz", name: "white rum", type: "spirit", oz: 2 },
      { amt: "1 oz", name: "coconut cream", type: "other", oz: 1 },
      { amt: "1 oz", name: "pineapple juice", type: "topper", oz: 1 },
    ],
    steps: [
      "Blend all ingredients with a cup of ice until smooth.",
      "Pour into a hurricane glass.",
      "Garnish with a pineapple wedge and cherry.",
    ],
  },
  {
    name: "Dark 'n' Stormy", base: "Rum", method: "Built", glass: "Highball",
    desc: "Dark rum and ginger beer over ice. Built, not shaken, on purpose.",
    ingredients: [
      { amt: "2 oz", name: "dark rum", type: "spirit", oz: 2 },
      { amt: "1/4 oz", name: "lime juice, fresh", type: "citrus", oz: 0.25 },
      { amt: "top", name: "ginger beer", type: "topper", oz: 3 },
    ],
    steps: [
      "Fill a highball glass with ice.",
      "Add lime juice, then top with ginger beer.",
      "Float the dark rum on top.",
      "Garnish with a lime wedge.",
    ],
  },
  {
    name: "Moscow Mule", base: "Vodka", method: "Built", glass: "Copper Mug",
    desc: "Vodka, lime, ginger beer — served cold enough to fog the mug.",
    ingredients: [
      { amt: "2 oz", name: "vodka", type: "spirit", oz: 2 },
      { amt: "1/2 oz", name: "lime juice, fresh", type: "citrus", oz: 0.5 },
      { amt: "top", name: "ginger beer", type: "topper", oz: 3 },
    ],
    steps: [
      "Fill a copper mug with ice.",
      "Add vodka and lime juice, top with ginger beer.",
      "Stir once.",
      "Garnish with a lime wheel.",
    ],
  },
  {
    name: "Tom Collins", base: "Gin", method: "Shaken", glass: "Collins",
    desc: "A gin sour lengthened with soda. Tall, easy, built for a warm afternoon.",
    ingredients: [
      { amt: "2 oz", name: "gin", type: "spirit", oz: 2 },
      { amt: "1 oz", name: "lemon juice, fresh", type: "citrus", oz: 1 },
      { amt: "3/4 oz", name: "simple syrup", type: "sweet", oz: 0.75 },
      { amt: "top", name: "soda water", type: "topper", oz: 2 },
    ],
    steps: [
      "Shake gin, lemon, and syrup with ice.",
      "Strain over fresh ice in a collins glass.",
      "Top with soda water and stir once.",
      "Garnish with a lemon wheel and cherry.",
    ],
  },
  {
    name: "White Lady", base: "Gin", method: "Shaken", glass: "Coupe",
    desc: "Gin, orange liqueur, lemon. The Sidecar's colder, gin-forward cousin.",
    ingredients: [
      { amt: "2 oz", name: "gin", type: "spirit", oz: 2 },
      { amt: "1 oz", name: "Cointreau", type: "modifier", oz: 1 },
      { amt: "3/4 oz", name: "lemon juice, fresh", type: "citrus", oz: 0.75 },
    ],
    steps: [
      "Shake all ingredients with ice.",
      "Double strain into a chilled coupe.",
      "No garnish needed.",
    ],
  },
  {
    name: "Vieux Carré", base: "Whiskey", method: "Stirred", glass: "Rocks",
    desc: "Rye, cognac, vermouth, two bitters, a rinse of Bénédictine. New Orleans in full.",
    ingredients: [
      { amt: "1 oz", name: "rye whiskey", type: "spirit", oz: 1 },
      { amt: "1 oz", name: "cognac", type: "spirit", oz: 1 },
      { amt: "1 oz", name: "sweet vermouth", type: "modifier", oz: 1 },
      { amt: "2 dash", name: "Peychaud's bitters", type: "other", oz: null },
      { amt: "2 dash", name: "Angostura bitters", type: "other", oz: null },
      { amt: "1 tsp", name: "Bénédictine", type: "modifier", oz: 0.17 },
    ],
    steps: [
      "Stir all ingredients with ice.",
      "Strain over fresh ice in a rocks glass.",
      "Garnish with a lemon twist.",
    ],
  },
  {
    name: "Jungle Bird", base: "Rum", method: "Shaken", glass: "Rocks",
    desc: "Dark rum and Campari with pineapple and lime. Bitter-tropical, no apology.",
    ingredients: [
      { amt: "1 1/2 oz", name: "dark rum", type: "spirit", oz: 1.5 },
      { amt: "3/4 oz", name: "Campari", type: "modifier", oz: 0.75 },
      { amt: "3/4 oz", name: "pineapple juice", type: "topper", oz: 0.75 },
      { amt: "1/2 oz", name: "lime juice, fresh", type: "citrus", oz: 0.5 },
      { amt: "1/2 oz", name: "simple syrup", type: "sweet", oz: 0.5 },
    ],
    steps: [
      "Shake all ingredients with ice.",
      "Strain over fresh ice in a rocks glass.",
      "Garnish with a pineapple wedge.",
    ],
  },
  {
    name: "Espresso Martini", base: "Vodka", method: "Shaken", glass: "Coupe",
    desc: "Vodka, fresh espresso, coffee liqueur. Shaken hard for the crema.",
    ingredients: [
      { amt: "2 oz", name: "vodka", type: "spirit", oz: 2 },
      { amt: "1 oz", name: "espresso, fresh-pulled", type: "other", oz: 1 },
      { amt: "1/2 oz", name: "coffee liqueur", type: "modifier", oz: 0.5 },
      { amt: "1/4 oz", name: "simple syrup", type: "sweet", oz: 0.25 },
    ],
    steps: [
      "Shake all ingredients very hard with ice, to build foam.",
      "Double strain into a chilled coupe.",
      "Garnish with three coffee beans.",
    ],
  },
  {
    name: "Amaretto Sour", base: "Other", method: "Shaken", glass: "Rocks",
    desc: "Amaretto standing in as the base spirit, sharpened with lemon and egg white.",
    ingredients: [
      { amt: "2 oz", name: "amaretto", type: "spirit", oz: 2 },
      { amt: "3/4 oz", name: "lemon juice, fresh", type: "citrus", oz: 0.75 },
      { amt: "1/2 oz", name: "simple syrup", type: "sweet", oz: 0.5 },
      { amt: "1/2 oz", name: "egg white (optional)", type: "other", oz: 0.5 },
    ],
    steps: [
      "Dry shake all ingredients without ice for 15 seconds.",
      "Add ice and shake again until cold.",
      "Strain over fresh ice.",
      "Garnish with a brandied cherry.",
    ],
  },
  {
    name: "Gimlet", base: "Gin", method: "Shaken", glass: "Coupe",
    desc: "Gin, lime, sugar. A Navy fix for scurvy that turned into a classic.",
    ingredients: [
      { amt: "2 oz", name: "gin", type: "spirit", oz: 2 },
      { amt: "3/4 oz", name: "lime juice, fresh", type: "citrus", oz: 0.75 },
      { amt: "1/2 oz", name: "simple syrup", type: "sweet", oz: 0.5 },
    ],
    steps: [
      "Shake all ingredients with ice.",
      "Strain into a chilled coupe.",
      "Garnish with a lime wheel.",
    ],
  },
  {
    name: "Sidecar", base: "Other", method: "Shaken", glass: "Coupe",
    desc: "Cognac, orange liqueur, lemon. Sugar rim optional, argument mandatory.",
    ingredients: [
      { amt: "2 oz", name: "cognac", type: "spirit", oz: 2 },
      { amt: "3/4 oz", name: "Cointreau", type: "modifier", oz: 0.75 },
      { amt: "3/4 oz", name: "lemon juice, fresh", type: "citrus", oz: 0.75 },
    ],
    steps: [
      "Sugar the rim of a coupe, if using.",
      "Shake all ingredients with ice.",
      "Strain into the prepared glass.",
      "No garnish needed.",
    ],
  },
  {
    name: "Bramble", base: "Gin", method: "Built", glass: "Rocks",
    desc: "Gin sour over crushed ice, bled through with blackberry liqueur.",
    ingredients: [
      { amt: "2 oz", name: "gin", type: "spirit", oz: 2 },
      { amt: "3/4 oz", name: "lemon juice, fresh", type: "citrus", oz: 0.75 },
      { amt: "1/2 oz", name: "simple syrup", type: "sweet", oz: 0.5 },
      { amt: "1/2 oz", name: "crème de mûre, drizzled", type: "modifier", oz: 0.5 },
    ],
    steps: [
      "Shake gin, lemon, and syrup with ice.",
      "Pour over crushed ice in a rocks glass.",
      "Drizzle crème de mûre over the top so it bleeds through.",
      "Garnish with a blackberry.",
    ],
  },
  {
    name: "Hemingway Daiquiri", base: "Rum", method: "Shaken", glass: "Coupe",
    desc: "A dry daiquiri with grapefruit and maraschino standing in for sugar.",
    ingredients: [
      { amt: "2 oz", name: "white rum", type: "spirit", oz: 2 },
      { amt: "3/4 oz", name: "lime juice, fresh", type: "citrus", oz: 0.75 },
      { amt: "1/2 oz", name: "grapefruit juice, fresh", type: "citrus", oz: 0.5 },
      { amt: "1/2 oz", name: "maraschino liqueur", type: "modifier", oz: 0.5 },
    ],
    steps: [
      "Shake all ingredients with ice.",
      "Double strain into a chilled coupe.",
      "No garnish needed.",
    ],
  },
];

// A handful of step-verbs we like to see in bold when rendered as markdown.
const LEAD_VERBS = [
  "Shake", "Stir", "Strain", "Add", "Garnish", "Fill", "Muddle", "Dry",
  "Salt", "Sugar", "Float", "Top", "Pour", "Combine", "Express", "Drizzle",
  "Gently",
];

// Turns a plain-text step ("Shake all ingredients with ice.") into a
// lightly-styled markdown line by bolding the leading action verb.
function stepToMarkdown(step) {
  const match = LEAD_VERBS.find((v) => step.startsWith(v));
  if (!match) return step;
  return `**${match}**${step.slice(match.length)}`;
}

// Renders a drink's steps array as a single markdown ordered list.
export function stepsToMarkdown(steps) {
  return steps.map((s, i) => `${i + 1}. ${stepToMarkdown(s)}`).join("\n");
}

// Splits a card description on its em dash (every entry follows an
// "ingredients — tasting note" shape) and renders the ingredients in bold
// with the tasting note in italics, as markdown.
export function descToMarkdown(desc) {
  const dashIndex = desc.indexOf("—");
  if (dashIndex === -1) return desc;
  const lead = desc.slice(0, dashIndex).trim();
  const rest = desc.slice(dashIndex + 1).trim();
  return `**${lead}** — _${rest}_`;
}

export const DRINKS = RAW_DRINKS.map((d, i) => ({ ...d, id: i }));

export const BASES = ["All", ...Array.from(new Set(DRINKS.map((d) => d.base))).sort()];
export const METHODS = ["All", ...Array.from(new Set(DRINKS.map((d) => d.method)))];

export function buildBarSegments(drink) {
  const measured = drink.ingredients.filter((i) => i.oz);
  const total = measured.reduce((s, i) => s + i.oz, 0);
  return measured.map((i) => ({ pct: (i.oz / total) * 100, type: i.type }));
}
