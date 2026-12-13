"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const SECTIONS = [
  ["about", "about"],
  ["experience", "experience"],
  ["projects", "projects"],
  ["skills", "skills"],
  ["achievements", "achievements"],
  ["resume", "resume"],
  ["contact", "contact"],
] as const;

export default function Nav({ name }: { name: string }) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#top" className="nav-name">
          {name.split(" ")[0].toLowerCase()}
          <span className="nav-dot">.</span>
        </a>
        <nav aria-label="Sections">
          <ul>
            {SECTIONS.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className={active === id ? "on" : ""}>
                  {label}
                  <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M2 6 C 25 2, 55 9, 98 4" vectorEffect="non-scaling-stroke" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
