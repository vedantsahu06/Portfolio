import type { ReactNode } from "react";

type Kind = "underline" | "circle" | "highlight" | "box" | "double";

// Hand-drawn strokes in a 100x100 box. They stretch to the word they mark.
const PATHS: Record<Exclude<Kind, "highlight">, string[]> = {
  underline: ["M1 60 C 18 40, 40 75, 62 52 S 92 45, 99 55"],
  double: ["M1 40 C 25 30, 60 50, 99 36", "M4 80 C 30 70, 65 88, 97 74"],
  circle: [
    "M55 6 C 85 4, 99 30, 97 54 C 95 82, 68 97, 44 95 C 16 93, 2 72, 3 46 C 4 20, 26 3, 62 9",
  ],
  box: ["M3 6 C 30 3, 70 5, 97 3 C 98 35, 96 70, 97 96 C 65 98, 30 95, 3 97 C 2 65, 4 35, 3 6"],
};

/**
 * Wraps text in an annotation that draws itself when scrolled into view.
 * The InView observer adds the `in` class; CSS wipes the stroke in from left to right.
 * (A clip-path wipe is used because the SVG is stretched, and dash-based drawing
 * breaks with non-scaling strokes.)
 */
export default function Mark({
  children,
  kind = "underline",
  color = "accent",
  delay = 0,
}: {
  children: ReactNode;
  kind?: Kind;
  color?: "accent" | "blue";
  delay?: number;
}) {
  const style = { "--d": `${delay}ms` } as React.CSSProperties;

  if (kind === "highlight") {
    return (
      <span className="mark mark-hl" style={style}>
        {children}
      </span>
    );
  }

  return (
    <span className={`mark mark-${kind} mark-${color}`} style={style}>
      {children}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {PATHS[kind].map((d, i) => (
          <path key={i} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
    </span>
  );
}

/** Renders a string, turning **text** into highlighter marks. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 ? (
          <Mark key={i} kind="highlight" delay={150}>
            {p}
          </Mark>
        ) : (
          p
        ),
      )}
    </>
  );
}
