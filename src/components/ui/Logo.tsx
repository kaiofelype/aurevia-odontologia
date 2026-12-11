import { LOGO } from "./logo-paths";
import { cn } from "@/lib/cn";

type Tone = "light" | "dark";

/** Assinatura completa (texto em curvas): "Aurévia" com o A em arco + "odontologia". */
export function Logo({ className, tone = "light", title = "Aurévia odontologia" }: { className?: string; tone?: Tone; title?: string }) {
  const text = tone === "light" ? "var(--color-grafite)" : "var(--color-off)";
  const sub = tone === "light" ? "var(--color-verde)" : "var(--color-salvia)";
  return (
    <svg viewBox={`0 0 ${LOGO.width} ${LOGO.height}`} className={cn("h-auto", className)} role="img" aria-label={title}>
      <g transform={`translate(0 ${LOGO.top})`}>
        <path d={LOGO.arc} fill="none" stroke="var(--color-salvia)" strokeWidth={LOGO.arcWidth} />
        <path d={LOGO.letters} fill={text} />
        <path d={LOGO.sub} fill={sub} />
      </g>
    </svg>
  );
}

/** Só o nome, sem "odontologia" (para o header e para o rodapé em grande escala). */
export function Wordmark({ className, tone = "light" }: { className?: string; tone?: Tone }) {
  const text = tone === "light" ? "var(--color-grafite)" : "var(--color-off)";
  // Altura útil do nome: do topo do acento até a base das letras
  const h = 680;
  return (
    <svg viewBox={`0 ${-LOGO.top + 20} ${LOGO.width} ${h + LOGO.top - 20}`} className={cn("h-auto", className)} aria-hidden>
      <path d={LOGO.arc} fill="none" stroke="var(--color-salvia)" strokeWidth={LOGO.arcWidth} />
      <path d={LOGO.letters} fill={text} />
    </svg>
  );
}

/** Símbolo: o "A" com o arco no lugar da barra. */
export function LogoMark({ className, tone = "light" }: { className?: string; tone?: Tone }) {
  const text = tone === "light" ? "var(--color-grafite)" : "var(--color-off)";
  return (
    <svg viewBox={`0 0 ${LOGO.symbol.width} ${LOGO.symbol.height}`} className={cn("h-auto", className)} aria-hidden>
      <path d={LOGO.arc} fill="none" stroke="var(--color-salvia)" strokeWidth={LOGO.arcWidth + 6} />
      <path d={LOGO.symbol.a} fill={text} />
    </svg>
  );
}
