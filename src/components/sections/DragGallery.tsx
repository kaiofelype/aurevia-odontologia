"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Galeria horizontal: arrasta com o mouse, desliza no toque (scroll nativo com snap),
 * botões anterior/próximo e uma linha de progresso. Sem biblioteca.
 */
export function DragGallery({ items, photos }: { items: { title: string; text: string }[]; photos: React.ReactNode[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });
  const drag = useRef({ active: false, x: 0, left: 0, moved: false });

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? el.scrollLeft / max : 0;
      setProgress(p);
      setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  function step(dir: 1 | -1) {
    const el = trackRef.current;
    const card = el?.querySelector<HTMLElement>("li");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: "smooth" });
  }

  function onPointerDown(e: React.PointerEvent<HTMLUListElement>) {
    if (e.pointerType !== "mouse") return;
    drag.current = { active: true, x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
  }
  function onPointerMove(e: React.PointerEvent<HTMLUListElement>) {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 4) {
      d.moved = true;
      e.currentTarget.dataset.dragging = "true";
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (d.moved) e.currentTarget.scrollLeft = d.left - dx;
  }
  function endDrag(e: React.PointerEvent<HTMLUListElement>) {
    if (!drag.current.active) return;
    drag.current.active = false;
    const el = e.currentTarget;
    delete el.dataset.dragging;
    // Ao soltar, encaixa no cartão mais próximo
    const card = el.querySelector<HTMLElement>("li");
    if (card && drag.current.moved) {
      const w = card.offsetWidth + 20;
      el.scrollTo({ left: Math.round(el.scrollLeft / w) * w, behavior: "smooth" });
    }
  }

  return (
    <div className="mt-8 lg:mt-12">
      <ul
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        aria-label="Fotos da estrutura da clínica"
        tabIndex={0}
        className="drag-track flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-2 sm:scroll-px-8 sm:px-8 lg:scroll-px-[max(3rem,calc((100vw-80rem)/2+3rem))] lg:px-[max(3rem,calc((100vw-80rem)/2+3rem))]"
      >
        {items.map((it, i) => (
          <li
            key={it.title}
            data-reveal=""
            style={{ ["--d" as string]: `${i * 0.08}s`, ["--y" as string]: "0px" }}
            className="group w-[86vw] shrink-0 snap-start select-none sm:w-[70vw] lg:w-[52rem]"
          >
            {photos[i]}
            <div className="mt-5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
              <h3 className="text-[1.875rem] font-normal italic leading-tight">{it.title}</h3>
              <p className="text-grafite/75">{it.text}</p>
            </div>
          </li>
        ))}
        <li aria-hidden className="w-px shrink-0" />
      </ul>

      <div className="mx-auto mt-6 flex max-w-[80rem] items-center gap-6 px-5 sm:px-8 lg:px-12">
        <div className="relative h-px flex-1 overflow-hidden bg-grafite/15">
          <span
            className="absolute inset-y-0 left-0 w-full origin-left bg-verde transition-transform duration-300"
            style={{ transform: `scaleX(${Math.max(0.12, progress)})` }}
          />
        </div>
        <div className="flex gap-2">
          {([-1, 1] as const).map((dir) => {
            const disabled = dir === -1 ? edges.start : edges.end;
            const Icon = dir === -1 ? ArrowLeft : ArrowRight;
            return (
              <button
                key={dir}
                type="button"
                onClick={() => step(dir)}
                disabled={disabled}
                aria-label={dir === -1 ? "Foto anterior" : "Próxima foto"}
                className={cn(
                  "grid size-12 place-items-center rounded-full border border-grafite/20 text-grafite transition-[background,color,border,opacity] duration-300 hover:border-verde hover:bg-verde hover:text-off",
                  disabled && "pointer-events-none opacity-35",
                )}
              >
                <Icon className="size-4" strokeWidth={1.6} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
