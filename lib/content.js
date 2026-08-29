import fs from "fs";
import path from "path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content");

// Reads every markdown file in content/<lang>/ and returns the drinks in
// a stable, alphabetical-by-filename order so ids line up across languages.
export function loadDrinks(lang) {
  const dir = path.join(CONTENT_DIR, lang);
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort();

  return files.map((file, i) => {
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const { data, content } = matter(raw);
    const steps = content
      .trim()
      .split("\n")
      .filter(Boolean)
      .map((line) => line.replace(/^\d+\.\s*/, "").trim());

    return {
      id: i,
      slug: file.replace(/\.md$/, ""),
      name: data.name,
      base: data.base,
      method: data.method,
      glass: data.glass,
      desc: data.desc,
      ingredients: data.ingredients,
      steps,
    };
  });
}
