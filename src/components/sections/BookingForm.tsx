"use client";

import { useEffect, useId, useRef, useState } from "react";
import { MessageSquareText, Phone, User } from "lucide-react";
import { siteConfig } from "@/config/site";
import { bookingMessage, formatDateBR, whatsappLink, type BookingData } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";
import { ButtonArrow, buttonClass } from "@/components/ui/Button";
import { DatePicker } from "@/components/ui/DatePicker";
import { cn } from "@/lib/cn";

type Errors = Partial<Record<keyof BookingData, string>>;

const initial: BookingData = { treatment: "", date: "", period: "", name: "", phone: "", notes: "" };

const toISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function maskPhone(value: string) {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function validateStep1(data: BookingData, today: string): Errors {
  const e: Errors = {};
  if (!data.treatment) e.treatment = "Escolha o que você procura.";
  if (!data.date) e.date = "Escolha uma data.";
  else if (data.date < today) e.date = "Escolha uma data a partir de hoje.";
  else {
    const [y, m, d] = data.date.split("-").map(Number);
    if ((siteConfig.booking.closedWeekdays as readonly number[]).includes(new Date(y, m - 1, d).getDay()))
      e.date = "Não atendemos neste dia. Escolha outra data.";
  }
  if (!data.period) e.period = "Escolha um período.";
  return e;
}

function validateStep2(data: BookingData): Errors {
  const e: Errors = {};
  if (data.name.trim().length < 3) e.name = "Informe seu nome completo.";
  const digits = data.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 11) e.phone = "Informe um WhatsApp com DDD.";
  if ((data.notes ?? "").length > 240) e.notes = "Use no máximo 240 caracteres.";
  return e;
}

export function BookingForm({ treatments }: { treatments: string[] }) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [data, setData] = useState<BookingData>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [today, setToday] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => setToday(toISO(new Date())), []);

  // "Agendar avaliação" na lista de especialidades já escolhe o tratamento aqui
  useEffect(() => {
    const onPick = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      setData((d) => ({ ...d, treatment: name }));
      setErrors((er) => ({ ...er, treatment: undefined }));
      setStep(1);
    };
    window.addEventListener("aurevia:tratamento", onPick);
    return () => window.removeEventListener("aurevia:tratamento", onPick);
  }, []);

  // Cartão acompanha o mouse: inclina em 3D e desliza levemente na direção do cursor
  const tiltFrame = useRef(0);
  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const card = e.currentTarget;
    // Com o calendário aberto, o cartão fica parado para facilitar a escolha
    if (card.querySelector('[data-picker-open="true"]')) return onPointerLeave(e);
    const { clientX, clientY } = e;
    cancelAnimationFrame(tiltFrame.current);
    tiltFrame.current = requestAnimationFrame(() => {
      const r = card.getBoundingClientRect();
      const x = (clientX - r.left) / r.width - 0.5;
      const y = (clientY - r.top) / r.height - 0.5;
      card.dataset.tracking = "true";
      card.style.setProperty("--tx", `${(x * 12).toFixed(2)}px`);
      card.style.setProperty("--ty", `${(y * 12).toFixed(2)}px`);
      card.style.setProperty("--ry", `${(x * 6).toFixed(2)}deg`);
      card.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
      card.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
    });
  }
  function onPointerLeave(e: React.PointerEvent<HTMLDivElement>) {
    const card = e.currentTarget;
    cancelAnimationFrame(tiltFrame.current);
    card.dataset.tracking = "false";
    for (const v of ["--tx", "--ty", "--rx", "--ry"]) card.style.removeProperty(v);
  }

  // Leva o foco ao título da etapa ao avançar/voltar (leitores de tela)
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
    const card = cardRef.current;
    if (card && card.getBoundingClientRect().top < 80) {
      requestAnimationFrame(() => card.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  }, [step]);

  const update = <K extends keyof BookingData>(key: K, value: BookingData[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  function focusFirstError(errs: Errors) {
    const first = Object.keys(errs)[0];
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (step === 1) {
      const errs = validateStep1(data, today);
      setErrors(errs);
      if (Object.keys(errs).length) return focusFirstError(errs);
      track("agendamento_etapa_1", { tratamento: data.treatment, periodo: data.period });
      setStep(2);
      return;
    }
    if (step === 2) {
      const errs = validateStep2(data);
      setErrors(errs);
      if (Object.keys(errs).length) return focusFirstError(errs);
      track("agendamento_enviado", { tratamento: data.treatment });
      if (!siteConfig.demoMode) window.open(whatsappLink(bookingMessage(data)), "_blank", "noopener,noreferrer");
      setStep(3);
    }
  }

  const errorText = (key: keyof BookingData) =>
    errors[key] ? (
      <p id={`${id}-${key}-error`} className="mt-2 text-sm text-[#a4452c]" role="alert">
        {errors[key]}
      </p>
    ) : null;
  const describedBy = (key: keyof BookingData) => (errors[key] ? `${id}-${key}-error` : undefined);

  const stepTitles = { 1: "Sua consulta", 2: "Seus dados", 3: "Mensagem pronta" } as const;
  const label = "block text-[0.9375rem] font-medium text-grafite";

  return (
    <div
      ref={cardRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="form-card relative rounded-[2rem] p-6 sm:p-10 lg:rounded-[2.25rem] lg:p-12"
    >
      {/* Etapas */}
      <div className="flex items-center justify-between gap-6">
        <h3 ref={headingRef} tabIndex={-1} className="text-[2rem] font-light leading-tight focus:outline-none sm:text-[2.25rem]">
          {stepTitles[step]}
        </h3>
        {step < 3 ? (
          <p className="shrink-0 text-sm tabular-nums text-grafite/70">
            <span className="sr-only">Etapa </span>
            {step} <span aria-hidden>/</span>
            <span className="sr-only"> de </span> 2
          </p>
        ) : null}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2" aria-hidden>
        {[1, 2].map((s) => (
          <span key={s} className="h-1 overflow-hidden rounded-full bg-bege">
            <span
              className="block h-full origin-left rounded-full bg-verde transition-transform duration-700 ease-[var(--ease-calma)]"
              style={{ transform: `scaleX(${step >= s ? 1 : 0})` }}
            />
          </span>
        ))}
      </div>

      <div key={step} className={step > 1 ? "anim-in" : undefined}>
        {step === 3 ? (
          <div className="mt-8" role="status">
            <p className="leading-relaxed text-grafite/80">
              {siteConfig.demoMode
                ? "Este é um projeto de demonstração: nenhuma mensagem foi enviada. Em um site em produção, o WhatsApp da clínica abriria com a mensagem abaixo já preenchida."
                : "Abrimos o WhatsApp com a sua mensagem pronta. É só enviar para confirmarmos o horário."}
            </p>
            <pre className="mt-6 whitespace-pre-wrap rounded-[1.5rem] border border-bege bg-bege-claro/60 p-6 font-sans text-[0.9375rem] leading-relaxed text-grafite">
              {bookingMessage(data)}
            </pre>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {!siteConfig.demoMode ? (
                <a href={whatsappLink(bookingMessage(data))} target="_blank" rel="noopener noreferrer" className={buttonClass("primary")}>
                  Abrir o WhatsApp novamente
                </a>
              ) : null}
              <button
                type="button"
                className={buttonClass("outline")}
                onClick={() => {
                  setData(initial);
                  setStep(1);
                }}
              >
                Fazer outro agendamento
              </button>
            </div>
          </div>
        ) : (
          <form ref={formRef} noValidate onSubmit={onSubmit} aria-describedby={`${id}-hint`} className="mt-8">
            <p id={`${id}-hint`} className="sr-only">
              Etapa {step} de 2. Todos os campos são obrigatórios, exceto observações.
            </p>

            {step === 1 ? (
              <div className="grid gap-8">
                <fieldset>
                  <legend className={label}>Interesse</legend>
                  <div className="mt-3 flex flex-wrap gap-2" aria-describedby={describedBy("treatment")}>
                    {treatments.map((t) => (
                      <label key={t} className="cursor-pointer">
                        <input
                          type="radio"
                          name="treatment"
                          value={t}
                          checked={data.treatment === t}
                          onChange={() => update("treatment", t)}
                          className="peer sr-only"
                        />
                        <span className="chip inline-flex min-h-11 items-center rounded-full border border-grafite/15 bg-white/70 px-4 text-[0.9375rem]">
                          {t}
                        </span>
                      </label>
                    ))}
                  </div>
                  {errorText("treatment")}
                </fieldset>

                <div>
                  <label htmlFor={`${id}-date`} className={label}>
                    Data preferida
                  </label>
                  <div className="mt-3">
                    <DatePicker
                      id={`${id}-date`}
                      name="date"
                      value={data.date}
                      onChange={(iso) => update("date", iso)}
                      min={today || undefined}
                      disabledWeekdays={siteConfig.booking.closedWeekdays}
                      invalid={Boolean(errors.date)}
                      describedBy={describedBy("date")}
                      formatValue={formatDateBR}
                      closedNote={siteConfig.booking.closedNote}
                    />
                  </div>
                  {errorText("date")}
                </div>

                <fieldset>
                  <legend className={label}>Período</legend>
                  <div className="mt-3 grid grid-cols-3 gap-2" aria-describedby={describedBy("period")}>
                    {siteConfig.booking.periods.map((p) => (
                      <label key={p} className="cursor-pointer">
                        <input
                          type="radio"
                          name="period"
                          value={p}
                          checked={data.period === p}
                          onChange={() => update("period", p)}
                          className="peer sr-only"
                        />
                        <span className="chip flex min-h-12 items-center justify-center rounded-full border border-grafite/15 bg-white/70 px-4 text-[0.9375rem]">
                          {p}
                        </span>
                      </label>
                    ))}
                  </div>
                  {errorText("period")}
                </fieldset>
              </div>
            ) : (
              <div className="grid gap-7">
                <p className="rounded-full bg-bege-claro px-5 py-3 text-[0.9375rem] text-grafite/85 first-letter:uppercase">
                  {data.treatment} · {formatDateBR(data.date)} · {data.period.toLowerCase()}
                </p>
                <div>
                  <label htmlFor={`${id}-name`} className={label}>
                    Nome completo
                  </label>
                  <div className={cn("field-box mt-3", errors.name && "field-box-error")}>
                    <User aria-hidden className="size-5 shrink-0 text-verde" strokeWidth={1.5} />
                    <input
                      id={`${id}-name`}
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={data.name}
                      onChange={(e) => update("name", e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={describedBy("name")}
                      placeholder="Como podemos te chamar?"
                    />
                  </div>
                  {errorText("name")}
                </div>
                <div>
                  <label htmlFor={`${id}-phone`} className={label}>
                    WhatsApp
                  </label>
                  <div className={cn("field-box mt-3", errors.phone && "field-box-error")}>
                    <Phone aria-hidden className="size-5 shrink-0 text-verde" strokeWidth={1.5} />
                    <input
                      id={`${id}-phone`}
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      placeholder="(11) 90000-0000"
                      value={data.phone}
                      onChange={(e) => update("phone", maskPhone(e.target.value))}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={describedBy("phone")}
                    />
                  </div>
                  {errorText("phone")}
                </div>
                <div>
                  <label htmlFor={`${id}-notes`} className={label}>
                    Observações <span className="font-normal text-grafite/65">(opcional)</span>
                  </label>
                  <div className={cn("field-box mt-3 items-start py-4", errors.notes && "field-box-error")}>
                    <MessageSquareText aria-hidden className="mt-0.5 size-5 shrink-0 text-verde" strokeWidth={1.5} />
                    <textarea
                      id={`${id}-notes`}
                      name="notes"
                      rows={3}
                      maxLength={240}
                      placeholder="Algo que devemos saber? Sensibilidade, receio, melhor horário…"
                      value={data.notes}
                      onChange={(e) => update("notes", e.target.value)}
                      aria-invalid={Boolean(errors.notes)}
                      aria-describedby={describedBy("notes")}
                      className="resize-none"
                    />
                  </div>
                  {errorText("notes")}
                </div>
              </div>
            )}

            <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              {step === 2 ? (
                <button
                  type="button"
                  onClick={() => {
                    setErrors({});
                    setStep(1);
                  }}
                  className="link-underline self-start pb-0.5 text-[0.9375rem] font-medium text-grafite/80 hover:text-grafite"
                >
                  Voltar
                </button>
              ) : (
                <span />
              )}
              <span className="cta-ring">
                <button type="submit" className={buttonClass("primary", "w-full pr-3")}>
                  {step === 1 ? "Continuar" : "Gerar mensagem para o WhatsApp"}
                  <ButtonArrow />
                </button>
              </span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
