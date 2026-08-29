// Fetches a real photo for a drink from TheCocktailDB's free, no-signup API
// (https://www.thecocktaildb.com/api.php). Results are cached in memory so
// each drink is only looked up once per page load.

const IMAGE_CACHE = new Map();

// A few of our recipe names don't match TheCocktailDB's naming exactly.
const NAME_OVERRIDES = {
  "Corpse Reviver No. 2": "Corpse Reviver #2",
  "Vieux Carré": "Vieux Carre",
  "Dark 'n' Stormy": "Dark N Stormy",
  "Bee's Knees": "Bees Knees",
};

export async function fetchDrinkImage(name) {
  const query = NAME_OVERRIDES[name] || name;

  if (IMAGE_CACHE.has(query)) {
    return IMAGE_CACHE.get(query);
  }

  const promise = fetch(
    `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`
  )
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => data?.drinks?.[0]?.strDrinkThumb || null)
    .catch(() => null);

  IMAGE_CACHE.set(query, promise);
  const resolved = await promise;
  IMAGE_CACHE.set(query, resolved);
  return resolved;
}
