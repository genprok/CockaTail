"use client";

import { useEffect, useState } from "react";
import { fetchDrinkImage } from "./cocktailImage";

// Returns { src, status } for a drink name. status is "loading", "ready",
// or "empty" (no photo found — caller should show a fallback glass icon).
export function useDrinkImage(name) {
  const [state, setState] = useState({ src: null, status: "loading" });

  useEffect(() => {
    let cancelled = false;
    setState({ src: null, status: "loading" });

    fetchDrinkImage(name).then((src) => {
      if (cancelled) return;
      setState({ src, status: src ? "ready" : "empty" });
    });

    return () => {
      cancelled = true;
    };
  }, [name]);

  return state;
}
