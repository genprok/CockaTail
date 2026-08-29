"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "cockatail:lang";

export function useLanguage() {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "sv") setLang(saved);
    } catch {
      // ignore blocked storage
    }
  }, []);

  function changeLang(next) {
    setLang(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore blocked storage
    }
  }

  return [lang, changeLang];
}
