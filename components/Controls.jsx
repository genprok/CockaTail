"use client";

import { BASES, METHODS } from "@/lib/drinks";
import { BASE_LABEL_SV, METHOD_LABEL_SV, localizeLabel } from "@/lib/drinks.sv";
import { t } from "@/lib/i18n";

export default function Controls({ state, setState, resultCount, totalCount, onSurpriseMe, lang }) {
  return (
    <div className="controls">
      <div className="search-row">
        <div className="search-box">
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder={t(lang, "searchPlaceholder")}
            autoComplete="off"
            value={state.q}
            onChange={(e) => setState((s) => ({ ...s, q: e.target.value }))}
          />
        </div>
        <button className="surprise-btn" onClick={onSurpriseMe} type="button">
          {t(lang, "surpriseMe")}
        </button>
        <span className="count">{t(lang, "resultsOf", resultCount, totalCount)}</span>
      </div>

      <div className="filter-group">
        <span className="filter-label">{t(lang, "base")}</span>
        {BASES.map((b) => (
          <button
            key={b}
            className={`pill ${state.base === b ? "active" : ""}`}
            onClick={() => setState((s) => ({ ...s, base: b }))}
          >
            {localizeLabel(BASE_LABEL_SV, b, lang)}
          </button>
        ))}
      </div>

      <div className="filter-group">
        <span className="filter-label">{t(lang, "method")}</span>
        {METHODS.map((m) => (
          <button
            key={m}
            className={`pill ${state.method === m ? "active" : ""}`}
            onClick={() => setState((s) => ({ ...s, method: m }))}
          >
            {localizeLabel(METHOD_LABEL_SV, m, lang)}
          </button>
        ))}
        <button
          className={`pill favorites-pill ${state.favoritesOnly ? "active" : ""}`}
          onClick={() => setState((s) => ({ ...s, favoritesOnly: !s.favoritesOnly }))}
        >
          {t(lang, "favorites")}
        </button>
      </div>
    </div>
  );
}
