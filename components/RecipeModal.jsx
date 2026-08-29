"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { TYPE_COLOR, TYPE_LABEL, buildBarSegments, descToMarkdown, stepsToMarkdown } from "@/lib/drinks";
import {
  localizeDrink,
  localizeLabel,
  TYPE_LABEL_SV,
  BASE_LABEL_SV,
  METHOD_LABEL_SV,
  GLASS_LABEL_SV,
} from "@/lib/drinks.sv";
import { useDrinkImage } from "@/lib/useDrinkImage";
import { t } from "@/lib/i18n";
import GlassIcon from "./GlassIcon";

export default function RecipeModal({ drink: rawDrink, onClose, isFavorite, onToggleFavorite, lang }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  useEffect(() => {
    setCopied(false);
  }, [rawDrink]);

  const { src, status } = useDrinkImage(rawDrink?.name ?? "");

  if (!rawDrink) return null;

  const drink = localizeDrink(rawDrink, lang);
  const typeLabels = lang === "sv" ? TYPE_LABEL_SV : TYPE_LABEL;
  const segments = buildBarSegments(drink);
  const typesUsed = Array.from(new Set(segments.map((s) => s.type)));

  function handleCopy() {
    const text = [
      drink.name,
      "",
      "Ingredients:",
      ...drink.ingredients.map((i) => `- ${i.amt} ${i.name}`),
      "",
      "Method:",
      ...drink.steps.map((s, i) => `${i + 1}. ${s}`),
    ].join("\n");

    navigator.clipboard?.writeText(text).then(() => setCopied(true));
  }

  return (
    <div
      className="overlay open"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="ticket">
        <button className="ticket-close" onClick={onClose}>
          {t(lang, "close")}
        </button>

        <div className="ticket-photo">
          {status === "ready" ? (
            <img src={src} alt={drink.name} />
          ) : (
            <div className={`ticket-photo-fallback ${status === "loading" ? "is-loading" : ""}`}>
              <GlassIcon glass={drink.glass} />
            </div>
          )}
        </div>

        <p className="ticket-no">
          No. {String(drink.id + 1).padStart(2, "0")} — {localizeLabel(BASE_LABEL_SV, drink.base, lang).toUpperCase()}
        </p>
        <div className="ticket-title-row">
          <h2>{drink.name}</h2>
          <button
            className={`fav-btn large ${isFavorite ? "active" : ""}`}
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            onClick={() => onToggleFavorite(drink.id)}
          >
            {isFavorite ? "★" : "☆"}
          </button>
        </div>
        <div className="meta">
          <span>
            <b>{localizeLabel(METHOD_LABEL_SV, drink.method, lang)}</b>
          </span>
          <span>
            {localizeLabel(GLASS_LABEL_SV, drink.glass, lang)} {t(lang, "glass")}
          </span>
        </div>

        <div className="markdown desc-md">
          <ReactMarkdown>{descToMarkdown(drink.desc)}</ReactMarkdown>
        </div>

        <p className="section-label">{t(lang, "theBuild")}</p>
        <div className="build-bar">
          {segments.map((s, i) => (
            <span key={i} style={{ width: `${s.pct}%`, background: TYPE_COLOR[s.type] }} />
          ))}
        </div>
        <div className="build-legend">
          {typesUsed.map((type) => (
            <div key={type}>
              <span className="swatch" style={{ background: TYPE_COLOR[type] }} />
              {typeLabels[type]}
            </div>
          ))}
        </div>

        <p className="section-label">{t(lang, "ingredients")}</p>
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

        <p className="section-label">{t(lang, "methodLabel")}</p>
        <div className="markdown steps-md">
          <ReactMarkdown>{stepsToMarkdown(drink.steps)}</ReactMarkdown>
        </div>

        <div className="ticket-footer">
          <span className="glass-tag">{localizeLabel(GLASS_LABEL_SV, drink.glass, lang)}</span>
          <span>{t(lang, "ingredientsCount", drink.ingredients.length)}</span>
          <button className="copy-btn" onClick={handleCopy}>
            {copied ? t(lang, "copied") : t(lang, "copyRecipe")}
          </button>
        </div>
      </div>
    </div>
  );
}
