"use client";

import { useMemo, useState } from "react";
import { DRINKS } from "@/lib/drinks";
import { useFavorites } from "@/lib/useFavorites";
import { useLanguage } from "@/lib/useLanguage";
import { localizeDrink } from "@/lib/drinks.sv";
import Header from "@/components/Header";
import Controls from "@/components/Controls";
import RecipeGrid from "@/components/RecipeGrid";
import RecipeModal from "@/components/RecipeModal";
import Footer from "@/components/Footer";

export default function Page() {
  const [state, setState] = useState({ base: "All", method: "All", q: "", favoritesOnly: false });
  const [openId, setOpenId] = useState(null);
  const { toggle: toggleFavorite, isFavorite } = useFavorites();
  const [lang, setLang] = useLanguage();

  const filtered = useMemo(() => {
    return DRINKS.filter((d) => {
      if (state.base !== "All" && d.base !== state.base) return false;
      if (state.method !== "All" && d.method !== state.method) return false;
      if (state.favoritesOnly && !isFavorite(d.id)) return false;
      if (state.q) {
        const svDrink = localizeDrink(d, "sv");
        const hay = (
          d.name + " " + svDrink.name + " " +
          d.ingredients.map((i) => i.name).join(" ") + " " +
          svDrink.ingredients.map((i) => i.name).join(" ")
        ).toLowerCase();
        if (!hay.includes(state.q.toLowerCase())) return false;
      }
      return true;
    });
  }, [state, isFavorite]);

  const activeDrink = openId !== null ? DRINKS.find((d) => d.id === openId) : null;

  function handleSurpriseMe() {
    const pool = filtered.length > 0 ? filtered : DRINKS;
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
        totalCount={DRINKS.length}
        onSurpriseMe={handleSurpriseMe}
        lang={lang}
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
