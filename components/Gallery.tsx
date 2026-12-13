"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { Shot } from "@/data/portfolio";

const FLIP_MS = 560;

/**
 * A taped "photo" of a project. Clicking the picture flips it in place to the next
 * one; the "enlarge" button opens a lightbox (arrow keys to move, Esc to close).
 */
type Item = { src?: string; node?: ReactNode; alt: string; caption?: string; fit?: Shot["fit"] };

export default function Gallery({
  shots,
  label,
  lead,
  leadCaption = "how it works",
}: {
  shots: Shot[];
  label: string;
  /** Optional non-image first page, e.g. a hand-drawn sketch. */
  lead?: ReactNode;
  leadCaption?: string;
}) {
  const items: Item[] = [
    ...(lead ? [{ node: lead, alt: `${label} architecture sketch`, caption: leadCaption }] : []),
    ...shots,
  ];
  const n = items.length;
  const [shown, setShown] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (lightbox !== null && !d.open) d.showModal();
    if (lightbox === null && d.open) d.close();
  }, [lightbox]);

  function flip() {
    if (n < 2) {
      setLightbox(0);
      return;
    }
    if (flipping) return;
    setFlipping(true);
    // swap the picture when the card is edge-on, halfway through the turn
    timer.current = setTimeout(() => {
      setShown((i) => (i + 1) % n);
      timer.current = setTimeout(() => setFlipping(false), FLIP_MS / 2);
    }, FLIP_MS / 2);
  }

  const go = useCallback((step: number) => setLightbox((i) => (i === null ? i : (i + step + n) % n)), [n]);

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  }

  const cur = lightbox === null ? null : items[lightbox];
  const now = items[shown];

  return (
    <>
      <div className={`stack-wrap${n > 1 ? " is-stack" : ""}`}>
        {n > 1 && <span className="sheet-behind" aria-hidden="true" />}
        <div className={`photo${flipping ? " flipping" : ""}`} style={{ "--flip": `${FLIP_MS}ms` } as React.CSSProperties}>
          <span className="photo-bar">
            <span className="dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <button
              type="button"
              className="enlarge mono"
              onClick={() => setLightbox(shown)}
              aria-label={`Enlarge ${label} picture: ${now.caption ?? now.alt}`}
            >
              ⤢ enlarge
            </button>
          </span>
          <button
            type="button"
            className="photo-face"
            onClick={flip}
            aria-label={n > 1 ? `Show next ${label} picture (${shown + 1} of ${n})` : `Enlarge ${label} picture`}
          >
            {items.map((s, i) =>
              s.node ? (
                <span key="lead" className={`face-node${i === shown ? " on" : ""}`} aria-hidden={i !== shown}>
                  {s.node}
                </span>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={s.src}
                  src={s.src}
                  alt={i === shown ? s.alt : ""}
                  aria-hidden={i !== shown}
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className={`${i === shown ? "on" : ""}${s.fit === "contain" ? " fit-contain" : ""}`}
                />
              ),
            )}
          </button>
        </div>
        <span className="photo-count hand" aria-live="polite">
          {now.caption ?? ""}
          {n > 1 && (
            <>
              {" "}
              · {shown + 1}/{n} · click to flip ↻
            </>
          )}
        </span>
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        onClose={() => setLightbox(null)}
        onKeyDown={onKey}
        onClick={(e) => {
          if (e.target === e.currentTarget) setLightbox(null);
        }}
        aria-label={`${label} gallery`}
      >
        {cur && (
          <div className="lb-inner">
            <figure>
              {cur.node ? (
                <div className="lb-node">{cur.node}</div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={cur.src} alt={cur.alt} />
              )}
              <figcaption>
                <span className="hand">{cur.caption ?? cur.alt}</span>
                <span className="mono">
                  {lightbox! + 1} / {n}
                </span>
              </figcaption>
            </figure>
            {n > 1 && (
              <>
                <button type="button" className="lb-nav lb-prev" onClick={() => go(-1)} aria-label="Previous picture">
                  ←
                </button>
                <button type="button" className="lb-nav lb-next" onClick={() => go(1)} aria-label="Next picture">
                  →
                </button>
                <div className="lb-thumbs">
                  {items.map((s, i) => (
                    <button
                      key={s.src ?? "lead"}
                      type="button"
                      className={i === lightbox ? "on" : ""}
                      onClick={() => setLightbox(i)}
                      aria-label={`Show picture ${i + 1}: ${s.caption ?? s.alt}`}
                    >
                      {s.node ? (
                        <span className="thumb-node hand">sketch</span>
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={s.src} alt="" loading="lazy" />
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
            <button type="button" className="lb-close" onClick={() => setLightbox(null)} aria-label="Close gallery">
              ✕
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
