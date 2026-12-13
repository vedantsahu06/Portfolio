"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  const dark = theme === "dark";
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={dark ? "Switch to paper (light) theme" : "Switch to chalkboard (dark) theme"}
      title={dark ? "paper" : "chalkboard"}
    >
      <svg viewBox="0 0 32 32" aria-hidden="true">
        {dark ? (
          // hand-drawn sun
          <g>
            <path d="M16 10.5 C 19.5 10.3, 21.6 13, 21.4 16.2 C 21.2 19.4, 18.6 21.6, 15.6 21.4 C 12.4 21.1, 10.4 18.6, 10.6 15.6 C 10.8 12.8, 13 10.6, 16.6 10.8" />
            <path d="M16 3 L16.3 6.5 M16 25.6 L15.8 29 M3 16 L6.4 16.2 M25.7 15.9 L29 16 M6.6 6.8 L9 9.1 M23 22.9 L25.4 25.3 M25.3 6.7 L23 9 M9 23 L6.8 25.2" />
          </g>
        ) : (
          // hand-drawn moon
          <path d="M20.5 5 C 14 5.5, 9.5 10.5, 9.8 16.6 C 10.1 22.8, 15.4 27.2, 21.6 26.6 C 24.2 26.3, 26.2 25.2, 27.4 23.8 C 21.4 24.6, 16.2 20.4, 15.8 14.6 C 15.5 10.4, 17.6 6.9, 20.5 5 Z" />
        )}
      </svg>
    </button>
  );
}
