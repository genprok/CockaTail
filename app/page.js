"use client";

import { useMemo, useState } from "react";
import { DRINKS } from "@/lib/drinks";
import Header from "@/components/Header";
import Controls from "@/components/Controls";
import RecipeGrid from "@/components/RecipeGrid";
import RecipeModal from "@/components/RecipeModal";
import Footer from "@/components/Footer";

export default function Page() {
  const [state, setState] = useState({ base: "All", method: "All", q: "" });
  const [openId, setOpenId] = useState(null);

  const filtered = useMemo(() => {
    return DRINKS.filter((d) => {
      if (state.base !== "All" && d.base !== state.base) return false;
      if (state.method !== "All" && d.method !== state.method) return false;
      if (state.q) {
        const hay = (d.name + " " + d.ingredients.map((i) => i.name).join(" ")).toLowerCase();
        if (!hay.includes(state.q.toLowerCase())) return false;
      }
      return true;
    });
  }, [state]);

  const activeDrink = openId !== null ? DRINKS.find((d) => d.id === openId) : null;

  return (
    <>
      <Header />
      <Controls
        state={state}
        setState={setState}
        resultCount={filtered.length}
        totalCount={DRINKS.length}
      />
      <RecipeGrid drinks={filtered} onOpen={setOpenId} />
      <Footer />
      <RecipeModal drink={activeDrink} onClose={() => setOpenId(null)} />
    </>
  );
}
