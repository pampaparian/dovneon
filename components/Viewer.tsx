"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Render } from "@/content/works";

export type Plate = {
  render: Render;
  title: string;
  meta?: string;
  href?: string;
};

export type Layout = "plates" | "grid" | "screens" | "spread";

type Props = {
  plates: Plate[];
  layout: Layout;
  priority?: number;
};

const shape: Record<Layout, { list: string; item: string; sizes: string }> = {
  plates: { list: "plates", item: "plate", sizes: "(max-width: 800px) 100vw, 70vw" },
  grid: { list: "grid", item: "card", sizes: "(max-width: 800px) 100vw, 50vw" },
  screens: { list: "screens", item: "screen", sizes: "100vw" },
  spread: { list: "spread", item: "spread-page", sizes: "(max-width: 800px) 100vw, 50vw" },
};

export function Viewer({ plates, layout, priority = 0 }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const show = useCallback((i: number) => {
    setOpen(i);
    dialog.current?.showModal();
  }, []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + plates.length) % plates.length)),
    [plates.length],
  );

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setOpen(null);
    el.addEventListener("keydown", onKey);
    el.addEventListener("close", onClose);
    return () => {
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("close", onClose);
    };
  }, [step]);

  const current = open === null ? undefined : plates[open];
  const digits = String(plates.length).length;
  const num = (i: number) => String(i + 1).padStart(Math.max(2, digits), "0");

  return (
    <>
      <div className={shape[layout].list}>
        {plates.map((p, i) => (
          <figure key={p.render.src} className={shape[layout].item}>
            <button type="button" className="plate-open" onClick={() => show(i)} aria-label={`View ${p.title} full screen`}>
              <Image
                src={p.render.src}
                alt={p.render.alt}
                width={p.render.width}
                height={p.render.height}
                sizes={shape[layout].sizes}
                priority={i < priority}
                quality={90}
              />
            </button>
            <figcaption className="caption">
              <span className="numeral">{num(i)}</span>
              {p.href ? (
                <Link href={p.href} className="caption-title">
                  {p.title}
                </Link>
              ) : (
                <span className="caption-title">{p.title}</span>
              )}
              {p.meta ? <span className="meta">{p.meta}</span> : null}
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog ref={dialog} className="viewer" aria-label={current ? current.title : "Viewer"}>
        {current ? (
          <>
            <div className="viewer-stage" onClick={() => dialog.current?.close()}>
              <Image
                key={current.render.src}
                src={current.render.src}
                alt={current.render.alt}
                width={current.render.width}
                height={current.render.height}
                sizes="100vw"
                quality={95}
              />
            </div>
            <div className="viewer-bar">
              <span className="label">
                {num(open!)} / {num(plates.length - 1)}
              </span>
              <span className="viewer-title">{current.title}</span>
              <span className="viewer-nav">
                {plates.length > 1 ? (
                  <>
                    <button type="button" onClick={() => step(-1)}>
                      Previous
                    </button>
                    <button type="button" onClick={() => step(1)}>
                      Next
                    </button>
                  </>
                ) : null}
                <button type="button" onClick={() => dialog.current?.close()}>
                  Close
                </button>
              </span>
            </div>
          </>
        ) : null}
      </dialog>
    </>
  );
}
