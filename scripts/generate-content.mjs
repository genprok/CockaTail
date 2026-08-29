// Run once with `node scripts/generate-content.mjs` to turn the old
// lib/drinks.js + lib/drinks.sv.js data into individual markdown files
// under content/en/ and content/sv/.

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { DRINKS } from "../lib/drinks.js";
import { TRANSLATIONS_SV } from "../lib/drinks.sv.js";

function slugify(name) {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // strip accents
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const root = path.join(process.cwd(), "content");
fs.mkdirSync(path.join(root, "en"), { recursive: true });
fs.mkdirSync(path.join(root, "sv"), { recursive: true });

for (const drink of DRINKS) {
  const slug = slugify(drink.name);
  const sv = TRANSLATIONS_SV[drink.id];

  // English file
  const enFrontmatter = {
    name: drink.name,
    base: drink.base,
    method: drink.method,
    glass: drink.glass,
    desc: drink.desc,
    ingredients: drink.ingredients,
  };
  const enBody = drink.steps.map((s, i) => `${i + 1}. ${s}`).join("\n") + "\n";
  fs.writeFileSync(
    path.join(root, "en", `${slug}.md`),
    matter.stringify(enBody, enFrontmatter)
  );

  // Swedish file (falls back to English fields if a translation is missing)
  const svFrontmatter = {
    name: sv?.name || drink.name,
    base: drink.base,
    method: drink.method,
    glass: drink.glass,
    desc: sv?.desc || drink.desc,
    ingredients: drink.ingredients.map((ing, i) => ({
      ...ing,
      name: sv?.ingredients?.[i] || ing.name,
    })),
  };
  const svSteps = sv?.steps?.length === drink.steps.length ? sv.steps : drink.steps;
  const svBody = svSteps.map((s, i) => `${i + 1}. ${s}`).join("\n") + "\n";
  fs.writeFileSync(
    path.join(root, "sv", `${slug}.md`),
    matter.stringify(svBody, svFrontmatter)
  );
}

console.log(`Wrote ${DRINKS.length} drinks to content/en and content/sv`);
