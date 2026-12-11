"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { track } from "@/lib/analytics";

/** Perguntas em caixas arredondadas, em duas colunas; a resposta abre com altura animada. */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  const half = Math.ceil(items.length / 2);
  const columns = [items.slice(0, half), items.slice(half)];

  return (
    <div className="mt-8 grid gap-4 lg:mt-12 lg:grid-cols-2 lg:gap-5">
      {columns.map((col, c) => (
        <ul key={c} className="flex flex-col gap-4 lg:gap-5">
          {col.map((it, j) => {
            const i = c * half + j;
            const isOpen = open === i;
            return (
              <li
                key={it.q}
                data-reveal=""
                style={{ ["--d" as string]: `${j * 0.08}s` }}
                className="rounded-[1.75rem] border border-bege bg-white/60 transition-[background,box-shadow] duration-500 has-[[aria-expanded=true]]:bg-white has-[[aria-expanded=true]]:shadow-[0_24px_50px_-30px_rgb(37_45_41/0.3)]"
              >
                <h3 className="font-sans text-[1.0625rem] font-normal leading-snug tracking-normal">
                  <button
                    type="button"
                    id={`${id}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-a${i}`}
                    onClick={() => {
                      setOpen(isOpen ? null : i);
                      if (!isOpen) track("faq_abrir", { pergunta: it.q });
                    }}
                    className="flex w-full items-center justify-between gap-6 rounded-[1.75rem] px-6 py-5 text-left sm:px-7 sm:py-6"
                  >
                    <span className="font-display text-[1.5rem] leading-tight sm:text-[1.625rem]">{it.q}</span>
                    <span className="faq-icon grid size-10 shrink-0 place-items-center rounded-full border border-grafite/15 text-grafite">
                      <Plus aria-hidden className="size-4" strokeWidth={1.6} />
                    </span>
                  </button>
                </h3>
                <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} data-open={isOpen} className="faq-panel">
                  <div inert={!isOpen}>
                    <p className="px-6 pb-6 text-grafite/80 sm:px-7 sm:pb-7 sm:pr-20">{it.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
}
