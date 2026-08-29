"use client";

import { useMemo, useState } from "react";
import { useFavorites } from "@/lib/useFavorites";
import { useLanguage } from "@/lib/useLanguage";
import Header from "@/components/Header";
import Controls from "@/components/Controls";
import RecipeGrid from "@/components/RecipeGrid";
import RecipeModal from "@/components/RecipeModal";
import Footer from "@/components/Footer";

export default function PageClient({ drinksEn, drinksSv }) {
  const [state, setState] = useState({ base: "All", method: "All", q: "", favoritesOnly: false });
  const [openId, setOpenId] = useState(null);
  const { toggle: toggleFavorite, isFavorite } = useFavorites();
  const [lang, setLang] = useLanguage();

  const drinks = lang === "sv" ? drinksSv : drinksEn;

  const bases = useMemo(
    () => ["All", ...Array.from(new Set(drinksEn.map((d) => d.base))).sort()],
    [drinksEn]
  );
  const methods = useMemo(
    () => ["All", ...Array.from(new Set(drinksEn.map((d) => d.method)))],
    [drinksEn]
  );

  const filtered = useMemo(() => {
    return drinks.filter((d) => {
      if (state.base !== "All" && d.base !== state.base) return false;
      if (state.method !== "All" && d.method !== state.method) return false;
      if (state.favoritesOnly && !isFavorite(d.id)) return false;
      if (state.q) {
        const hay = (d.name + " " + d.ingredients.map((i) => i.name).join(" ")).toLowerCase();
        if (!hay.includes(state.q.toLowerCase())) return false;
      }
      return true;
    });
  }, [drinks, state, isFavorite]);

  const activeDrink = openId !== null ? drinks.find((d) => d.id === openId) : null;

  function handleSurpriseMe() {
    const pool = filtered.length > 0 ? filtered : drinks;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setOpenId(pick.id);
  }

  return (
    <>
      <Header lang={lang} onChangeLang={setLang} />
      <Controls
        state={state}
        setState={setState}
        resultCount={filtered.length}
        totalCount={drinks.length}
        onSurpriseMe={handleSurpriseMe}
        lang={lang}
        bases={bases}
        methods={methods}
      />
      <RecipeGrid
        drinks={filtered}
        onOpen={setOpenId}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
        lang={lang}
      />
      <Footer lang={lang} />
      <RecipeModal
        drink={activeDrink}
        onClose={() => setOpenId(null)}
        isFavorite={activeDrink ? isFavorite(activeDrink.id) : false}
        onToggleFavorite={toggleFavorite}
        lang={lang}
      />
    </>
  );
}
