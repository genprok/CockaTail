// Presentation helpers shared by both languages. The actual recipe content
// now lives as markdown files under content/en/ and content/sv/ (see
// lib/content.js) — this file only holds logic, no drink data.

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

export function buildBarSegments(drink) {
  const measured = drink.ingredients.filter((i) => i.oz);
  const total = measured.reduce((s, i) => s + i.oz, 0);
  return measured.map((i) => ({ pct: (i.oz / total) * 100, type: i.type }));
}

// A handful of step-verbs we like to see in bold when rendered as markdown.
const LEAD_VERBS = [
  "Shake", "Stir", "Strain", "Add", "Garnish", "Fill", "Muddle", "Dry",
  "Salt", "Sugar", "Float", "Top", "Pour", "Combine", "Express", "Drizzle",
  "Gently",
  // Swedish equivalents, so the same bolding works for the sv content too.
  "Skaka", "Rör", "Sila", "Tillsätt", "Garnera", "Fyll", "Mosa", "Torrskaka",
  "Salta", "Sockra", "Flottera", "Toppa", "Häll", "Blanda", "Pressa", "Droppa",
  "Kyl", "Vrid", "Mixa",
];

function stepToMarkdown(step) {
  const match = LEAD_VERBS.find((v) => step.startsWith(v));
  if (!match) return step;
  return `**${match}**${step.slice(match.length)}`;
}

// Renders a drink's steps array as a single markdown ordered list.
export function stepsToMarkdown(steps) {
  return steps.map((s, i) => `${i + 1}. ${stepToMarkdown(s)}`).join("\n");
}

// Splits a description on its em dash ("ingredients — tasting note") and
// renders the ingredients in bold with the tasting note in italics.
export function descToMarkdown(desc) {
  const dashIndex = desc.indexOf("—");
  if (dashIndex === -1) return desc;
  const lead = desc.slice(0, dashIndex).trim();
  const rest = desc.slice(dashIndex + 1).trim();
  return `**${lead}** — _${rest}_`;
}
