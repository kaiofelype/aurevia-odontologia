"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

/*
 * Calendário próprio no visual da marca (o seletor nativo do navegador não pode ser estilizado).
 * - Dias passados e dias da semana fechados ficam bloqueados.
 * - Teclado: setas movem 1 dia / 1 semana, PageUp/PageDown trocam o mês,
 *   Home/End vão ao início/fim da semana, Enter/Espaço escolhem, Esc fecha.
 * - Fecha ao clicar fora e devolve o foco ao campo.
 */

const MONTHS = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const WEEKDAYS = ["D", "S", "T", "Q", "Q", "S", "S"];
const WEEKDAYS_FULL = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];

const pad = (n: number) => String(n).padStart(2, "0");
const toISO = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromISO = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const sameDay = (a: Date, b: Date) => toISO(a) === toISO(b);

type Props = {
  id: string;
  name: string;
  value: string;
  onChange: (iso: string) => void;
  /** Data mínima (AAAA-MM-DD). */
  min?: string;
  /** Dias da semana bloqueados (0 = domingo). */
  disabledWeekdays?: readonly number[];
  invalid?: boolean;
  describedBy?: string;
  placeholder?: string;
  /** Texto do valor escolhido (ex.: "sexta-feira, 11 de dezembro"). */
  formatValue: (iso: string) => string;
  closedNote?: string;
};

export function DatePicker({
  id,
  name,
  value,
  onChange,
  min,
  disabledWeekdays = [],
  invalid,
  describedBy,
  placeholder = "Escolha uma data",
  formatValue,
  closedNote,
}: Props) {
  const [open, setOpen] = useState(false);
  const minDate = useMemo(() => (min ? fromISO(min) : null), [min]);
  const today = useMemo(() => new Date(), []);
  const initial = value ? fromISO(value) : minDate ?? today;
  const [view, setView] = useState(new Date(initial.getFullYear(), initial.getMonth(), 1));
  const [focused, setFocused] = useState<Date>(initial);
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const labelId = useId();

  const isDisabled = (d: Date) =>
    (minDate !== null && d < minDate) || (disabledWeekdays as number[]).includes(d.getDay());

  // Ao abrir: foca o dia escolhido (ou o primeiro disponível)
  function openPicker() {
    let start = value ? fromISO(value) : minDate ?? today;
    for (let i = 0; i < 14 && isDisabled(start); i++) start = addDays(start, 1);
    setFocused(start);
    setView(new Date(start.getFullYear(), start.getMonth(), 1));
    setOpen(true);
  }

  function close(returnFocus = true) {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  }

  function choose(d: Date) {
    if (isDisabled(d)) return;
    onChange(toISO(d));
    close();
  }

  // Foco segue o dia "focado" dentro da grade
  useEffect(() => {
    if (!open) return;
    const btn = gridRef.current?.querySelector<HTMLButtonElement>(`[data-iso="${toISO(focused)}"]`);
    btn?.focus({ preventScroll: true });
  }, [open, focused, view]);

  // Fecha ao clicar fora
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) close(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  function moveFocus(d: Date) {
    setFocused(d);
    if (d.getMonth() !== view.getMonth() || d.getFullYear() !== view.getFullYear()) {
      setView(new Date(d.getFullYear(), d.getMonth(), 1));
    }
  }

  function onGridKey(e: React.KeyboardEvent) {
    const map: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (e.key in map) {
      e.preventDefault();
      moveFocus(addDays(focused, map[e.key]));
    } else if (e.key === "PageUp" || e.key === "PageDown") {
      e.preventDefault();
      const delta = e.key === "PageUp" ? -1 : 1;
      moveFocus(new Date(focused.getFullYear(), focused.getMonth() + delta, focused.getDate()));
    } else if (e.key === "Home") {
      e.preventDefault();
      moveFocus(addDays(focused, -focused.getDay()));
    } else if (e.key === "End") {
      e.preventDefault();
      moveFocus(addDays(focused, 6 - focused.getDay()));
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  }

  const canPrev = !minDate || new Date(view.getFullYear(), view.getMonth(), 0) >= minDate;
  const firstWeekday = view.getDay();
  const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const selected = value ? fromISO(value) : null;

  return (
    <div ref={wrapRef} className="relative" data-picker-open={open ? "true" : undefined}>
      <button
        ref={triggerRef}
        id={id}
        name={name}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? close() : openPicker())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && !open) {
            e.preventDefault();
            openPicker();
          }
        }}
        className={cn("field-box group w-full text-left", invalid && "field-box-error", open && "field-box-open")}
      >
        <CalendarDays aria-hidden className="size-5 shrink-0 text-verde" strokeWidth={1.5} />
        <span className={cn("flex-1 truncate first-letter:uppercase", value ? "text-grafite" : "text-grafite/55")}>
          {value ? formatValue(value) : placeholder}
        </span>
        <ChevronDown
          aria-hidden
          className={cn("size-4 shrink-0 text-grafite/65 transition-transform duration-300", open && "rotate-180 text-verde")}
        />
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby={labelId}
          className="date-pop absolute inset-x-0 top-full z-40 mt-3 rounded-[1.5rem] border border-bege p-5 sm:p-6"
        >
          <div className="flex items-center justify-between">
            <p id={labelId} className="font-display text-[1.75rem] leading-none" aria-live="polite">
              {MONTHS[view.getMonth()]} <span className="italic text-verde">{view.getFullYear()}</span>
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
                disabled={!canPrev}
                aria-label="Mês anterior"
                className="grid size-9 place-items-center rounded-full border border-grafite/15 text-grafite/80 transition-colors hover:border-verde hover:text-verde disabled:pointer-events-none disabled:opacity-25"
              >
                <ChevronLeft className="size-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
                aria-label="Próximo mês"
                className="grid size-9 place-items-center rounded-full border border-grafite/15 text-grafite/80 transition-colors hover:border-verde hover:text-verde"
              >
                <ChevronRight className="size-4" strokeWidth={1.6} />
              </button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-7 text-center" aria-hidden>
            {WEEKDAYS.map((w, i) => (
              <span
                key={i}
                className={cn(
                  "pb-2 text-[0.6875rem] font-semibold tracking-[0.16em] text-grafite/55",
                  (disabledWeekdays as number[]).includes(i) && "text-grafite/25",
                )}
              >
                {w}
              </span>
            ))}
          </div>

          <div
            ref={gridRef}
            role="grid"
            aria-labelledby={labelId}
            onKeyDown={onGridKey}
            className="grid grid-cols-7 gap-y-1"
            key={`${view.getFullYear()}-${view.getMonth()}`}
          >
            {Array.from({ length: firstWeekday }, (_, i) => (
              <span key={`e${i}`} aria-hidden />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const d = new Date(view.getFullYear(), view.getMonth(), i + 1);
              const disabled = isDisabled(d);
              const isSel = selected !== null && sameDay(d, selected);
              const isToday = sameDay(d, today);
              const isFocus = sameDay(d, focused);
              return (
                <div key={i} role="gridcell" className="grid place-items-center">
                  <button
                    type="button"
                    data-iso={toISO(d)}
                    tabIndex={isFocus ? 0 : -1}
                    aria-selected={isSel}
                    aria-disabled={disabled || undefined}
                    aria-label={`${WEEKDAYS_FULL[d.getDay()]}, ${d.getDate()} de ${MONTHS[d.getMonth()].toLowerCase()}${disabled ? " — indisponível" : ""}`}
                    onClick={() => choose(d)}
                    onFocus={() => setFocused(d)}
                    className={cn(
                      "date-day relative grid size-10 place-items-center rounded-full text-[0.9375rem] tabular-nums transition-colors duration-200 sm:size-11",
                      disabled && "cursor-not-allowed text-grafite/25",
                      !disabled && !isSel && "text-grafite hover:bg-salvia-claro",
                      isSel && "date-day-selected bg-verde font-semibold text-off",
                      isToday && !isSel && "ring-1 ring-verde/50",
                    )}
                  >
                    {d.getDate()}
                  </button>
                </div>
              );
            })}
          </div>

          {closedNote ? (
            <p className="mt-4 flex items-center gap-2 border-t border-bege pt-4 text-xs text-grafite/65">
              <span aria-hidden className="size-1.5 rounded-full bg-grafite/30" />
              {closedNote}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
