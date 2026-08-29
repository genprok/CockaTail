"use client";

import ReactMarkdown from "react-markdown";
import { TYPE_COLOR, buildBarSegments, descToMarkdown } from "@/lib/drinks";
import { useDrinkImage } from "@/lib/useDrinkImage";
import GlassIcon from "./GlassIcon";

export default function RecipeCard({ drink, onOpen, isFavorite, onToggleFavorite }) {
  const segments = buildBarSegments(drink);
  const { src, status } = useDrinkImage(drink.name);

  return (
    <div className="card" onClick={() => onOpen(drink.id)}>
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
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(drink.id);
          }}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>

      <span className="card-no">No. {String(drink.id + 1).padStart(2, "0")}</span>
      <h3>{drink.name}</h3>
      <div className="tags">
        {drink.base} · {drink.method} · {drink.glass}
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
