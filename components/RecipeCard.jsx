"use client";

import ReactMarkdown from "react-markdown";
import { TYPE_COLOR, buildBarSegments, descToMarkdown } from "@/lib/drinks";
import { localizeDrink, localizeLabel, BASE_LABEL_SV, METHOD_LABEL_SV, GLASS_LABEL_SV } from "@/lib/drinks.sv";
import { useDrinkImage } from "@/lib/useDrinkImage";
import GlassIcon from "./GlassIcon";

export default function RecipeCard({ drink: rawDrink, onOpen, isFavorite, onToggleFavorite, lang }) {
  const drink = localizeDrink(rawDrink, lang);
  const segments = buildBarSegments(drink);
  const { src, status } = useDrinkImage(rawDrink.name);

  return (
    <div className="card" onClick={() => onOpen(rawDrink.id)}>
      <div className="card-photo">
        {status === "ready" ? (
          <img src={src} alt={drink.name} loading="lazy" />
        ) : (
          <div className={`card-photo-fallback ${status === "loading" ? "is-loading" : ""}`}>
            <GlassIcon glass={drink.glass} />
          </div>
        )}
        <button
          className={`fav-btn ${isFavorite ? "active" : ""}`}
          aria-label={isFavorite ? (lang === "sv" ? "Ta bort favorit" : "Remove from favorites") : (lang === "sv" ? "Lägg till favorit" : "Add to favorites")}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(rawDrink.id);
          }}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>

      <span className="card-no">No. {String(drink.id + 1).padStart(2, "0")}</span>
      <h3>{drink.name}</h3>
      <div className="tags">
        {localizeLabel(BASE_LABEL_SV, drink.base, lang)} · {localizeLabel(METHOD_LABEL_SV, drink.method, lang)} ·{" "}
        {localizeLabel(GLASS_LABEL_SV, drink.glass, lang)}
      </div>
      <div className="desc markdown">
        <ReactMarkdown>{descToMarkdown(drink.desc)}</ReactMarkdown>
      </div>
      <div className="mini-bar">
        {segments.map((s, i) => (
          <span key={i} style={{ width: `${s.pct}%`, background: TYPE_COLOR[s.type] }} />
        ))}
      </div>
    </div>
  );
}
