"use client";

import { LANGUAGES, t } from "@/lib/i18n";

export default function Header({ lang, onChangeLang }) {
  return (
    <header>
      <div className="header-top">
        <p className="eyebrow">{t(lang, "eyebrow")}</p>
        <div className="lang-switch">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              className={`lang-btn ${lang === l.code ? "active" : ""}`}
              onClick={() => onChangeLang(l.code)}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
      <h1>
        {t(lang, "titlePrefix")}
        <em>{t(lang, "titleEm")}</em>
      </h1>
      <p className="sub">{t(lang, "subtitle")}</p>
    </header>
  );
}
