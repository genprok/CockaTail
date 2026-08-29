"use client";

import { useEffect } from "react";
import { TYPE_COLOR, TYPE_LABEL, buildBarSegments } from "@/lib/drinks";

export default function RecipeModal({ drink, onClose }) {
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!drink) return null;

  const segments = buildBarSegments(drink);
  const typesUsed = Array.from(new Set(segments.map((s) => s.type)));

  return (
    <div
      className="overlay open"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="ticket">
        <button className="ticket-close" onClick={onClose}>
          CLOSE ✕
        </button>

        <p className="ticket-no">
          No. {String(drink.id + 1).padStart(2, "0")} — {drink.base.toUpperCase()}
        </p>
        <h2>{drink.name}</h2>
        <div className="meta">
          <span>
            <b>{drink.method}</b>
          </span>
          <span>{drink.glass} glass</span>
        </div>

        <p className="section-label">The Build</p>
        <div className="build-bar">
          {segments.map((s, i) => (
            <span key={i} style={{ width: `${s.pct}%`, background: TYPE_COLOR[s.type] }} />
          ))}
        </div>
        <div className="build-legend">
          {typesUsed.map((t) => (
            <div key={t}>
              <span className="swatch" style={{ background: TYPE_COLOR[t] }} />
              {TYPE_LABEL[t]}
            </div>
          ))}
        </div>

        <p className="section-label">Ingredients</p>
        <ul className="ingredients">
          {drink.ingredients.map((ing, i) => (
            <li key={i}>
              <span className="amt">{ing.amt}</span>
              <span className="name">
                <span className="ing-dot" style={{ background: TYPE_COLOR[ing.type] }} />
                {ing.name}
              </span>
            </li>
          ))}
        </ul>

        <p className="section-label">Method</p>
        <ol className="steps">
          {drink.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>

        <div className="ticket-footer">
          <span className="glass-tag">{drink.glass}</span>
          <span>{drink.ingredients.length} ingredients</span>
        </div>
      </div>
    </div>
  );
}
