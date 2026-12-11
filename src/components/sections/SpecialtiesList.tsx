"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

type Item = { name: string; text: string };

/** Escolhe o tratamento no formulário de agendamento e rola até ele. */
export function selectTreatment(name: string) {
  window.dispatchEvent(new CustomEvent("aurevia:tratamento", { detail: name }));
}

export function SpecialtiesList({
  items,
  previews,
  inline,
}: {
  items: Item[];
  previews: React.ReactNode[];
  inline: React.ReactNode[];
}) {
  const [active, setActive] = useState<number | null>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const lastX = useRef(0);

  // A foto segue o cursor (um único requestAnimationFrame por movimento, via variáveis CSS)
  function onPointerMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse") return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const list = listRef.current;
      const prev = previewRef.current;
      if (!list || !prev) return;
      const r = list.getBoundingClientRect();
      const y = clientY - r.top - prev.offsetHeight / 2;
      const x = (clientX - (r.left + r.width / 2)) * 0.18;
      const tilt = Math.max(-6, Math.min(6, (clientX - lastX.current) * 0.4));
      lastX.current = clientX;
      prev.style.setProperty("--py", `${Math.max(-40, Math.min(r.height - prev.offsetHeight + 40, y)).toFixed(1)}px`);
      prev.style.setProperty("--px", `${x.toFixed(1)}px`);
      prev.style.setProperty("--pr", `${tilt.toFixed(2)}deg`);
    });
  }

  // Pelo teclado, a foto vai para a linha focada
  function onFocusRow(i: number, el: HTMLElement) {
    setActive(i);
    const prev = previewRef.current;
    if (prev) {
      prev.style.setProperty("--py", `${el.offsetTop + el.offsetHeight / 2 - prev.offsetHeight / 2}px`);
      prev.style.setProperty("--px", "0px");
      prev.style.setProperty("--pr", "0deg");
    }
  }

  return (
    <div className="relative mt-8 lg:mt-12">
      {/* Foto flutuante (só desktop com mouse); decorativa: o texto da linha já descreve o tratamento */}
      <div
        ref={previewRef}
        aria-hidden
        className={cn(
          "spec-preview pointer-events-none absolute left-[calc(50%-8rem)] top-0 z-10 hidden aspect-[4/5] w-64 overflow-hidden rounded-[1.75rem] shadow-[0_40px_70px_-30px_rgb(37_45_41/0.55)] lg:block",
          active === null ? "scale-90 opacity-0" : "scale-100 opacity-100",
        )}
      >
        {previews.map((p, i) => (
          <div
            key={i}
            className={cn(
              "absolute inset-0 transition-[opacity,scale] duration-700 ease-[var(--ease-calma)]",
              active === i ? "scale-100 opacity-100" : "scale-110 opacity-0",
            )}
          >
            {p}
          </div>
        ))}
      </div>

      <ol
        ref={listRef}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setActive(null)}
        className="relative border-t border-grafite/15"
      >
        {items.map((it, i) => (
          <li
            key={it.name}
            data-reveal=""
            style={{ ["--d" as string]: `${i * 0.06}s` }}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            onFocus={(e) => onFocusRow(i, e.currentTarget)}
            data-active={active === i ? "true" : undefined}
            className="spec-row group relative grid gap-5 border-b border-grafite/15 py-6 lg:grid-cols-12 lg:gap-8 lg:py-7"
          >
            <div className="lg:hidden">{inline[i]}</div>
            <div className="flex items-baseline gap-5 lg:col-span-5">
              <span className="w-6 shrink-0 text-sm tabular-nums text-grafite/60">0{i + 1}</span>
              <h3
                className={cn(
                  "text-[clamp(2rem,3.2vw,2.875rem)] font-light italic leading-[1.05] transition-transform duration-700 ease-[var(--ease-calma)]",
                  active === i && "lg:translate-x-3",
                )}
              >
                {it.name}
              </h3>
            </div>
            <div className="pl-11 lg:col-span-4 lg:col-start-9 lg:pl-0">
              <p className="text-grafite/80">{it.text}</p>
              <a
                href="#agendar"
                onClick={() => {
                  selectTreatment(it.name);
                  track("especialidade_agendar", { tratamento: it.name });
                }}
                className="link-underline mt-4 inline-flex items-center gap-1.5 pb-0.5 text-[0.9375rem] font-medium text-verde"
              >
                Agendar avaliação
                <span className="sr-only"> de {it.name.toLowerCase()}</span>
                <ArrowUpRight aria-hidden className="size-4 transition-transform duration-500 group-hover:rotate-45" strokeWidth={1.6} />
              </a>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
