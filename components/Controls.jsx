"use client";

import { BASES, METHODS } from "@/lib/drinks";

export default function Controls({ state, setState, resultCount, totalCount, onSurpriseMe }) {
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
            placeholder="Search by name or ingredient…"
            autoComplete="off"
            value={state.q}
            onChange={(e) => setState((s) => ({ ...s, q: e.target.value }))}
          />
        </div>
        <button className="surprise-btn" onClick={onSurpriseMe} type="button">
          🎲 Surprise me
        </button>
        <span className="count">
          {resultCount} of {totalCount} recipes
        </span>
      </div>

      <div className="filter-group">
        <span className="filter-label">Base</span>
        {BASES.map((b) => (
          <button
            key={b}
            className={`pill ${state.base === b ? "active" : ""}`}
            onClick={() => setState((s) => ({ ...s, base: b }))}
          >
            {b}
          </button>
        ))}
      </div>

      <div className="filter-group">
        <span className="filter-label">Method</span>
        {METHODS.map((m) => (
          <button
            key={m}
            className={`pill ${state.method === m ? "active" : ""}`}
            onClick={() => setState((s) => ({ ...s, method: m }))}
          >
            {m}
          </button>
        ))}
        <button
          className={`pill favorites-pill ${state.favoritesOnly ? "active" : ""}`}
          onClick={() => setState((s) => ({ ...s, favoritesOnly: !s.favoritesOnly }))}
        >
          ★ Favorites
        </button>
      </div>
    </div>
  );
}
