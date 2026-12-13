"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Renders the resume PDF onto canvases with pdf.js, so it looks the same in every
 * browser (built-in PDF viewers ignore fit-to-width hints and often fail on phones).
 * pdf.js loads only when the clipboard gets near the viewport.
 */
export default function ResumeViewer({ src }: { src: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "ready" | "error">("idle");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let cancelled = false;
    let cleanup = () => {};

    async function render() {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
        const task = pdfjs.getDocument({ url: src });
        const doc = await task.promise;

        let lastWidth = 0;
        const draw = async () => {
          const width = el!.clientWidth;
          if (!width || width === lastWidth || cancelled) return;
          lastWidth = width;
          const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
          const canvases: HTMLCanvasElement[] = [];
          for (let n = 1; n <= doc.numPages; n++) {
            const page = await doc.getPage(n);
            const base = page.getViewport({ scale: 1 });
            const viewport = page.getViewport({ scale: (width / base.width) * dpr });
            const canvas = document.createElement("canvas");
            canvas.width = Math.floor(viewport.width);
            canvas.height = Math.floor(viewport.height);
            canvas.setAttribute("aria-hidden", "true");
            await page.render({ canvas, viewport }).promise;
            canvases.push(canvas);
          }
          if (cancelled) return;
          el!.replaceChildren(...canvases);
          setState("ready");
        };

        await draw();
        let t: ReturnType<typeof setTimeout>;
        const ro = new ResizeObserver(() => {
          clearTimeout(t);
          t = setTimeout(draw, 200);
        });
        ro.observe(el!);
        cleanup = () => {
          ro.disconnect();
          task.destroy();
        };
      } catch (err) {
        console.error("Resume preview failed", err);
        if (!cancelled) setState("error");
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          render();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      cleanup();
    };
  }, [src]);

  return (
    <div className="clip-paper" role="img" aria-label="Preview of Vedant Sahu's resume">
      {state !== "ready" && (
        <div className="pdf-fallback">
          {state === "error" ? (
            <>
              <p>Couldn&apos;t show the preview here.</p>
              <a className="ink-btn" href={src} target="_blank" rel="noreferrer">
                open resume ↗
              </a>
            </>
          ) : (
            <p className="hand loading">loading resume…</p>
          )}
        </div>
      )}
      <div ref={box} className="pdf-pages" />
    </div>
  );
}
