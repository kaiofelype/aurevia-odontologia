import { LOGO } from "@/components/ui/logo-paths";

/**
 * Abertura da marca, em todo carregamento: o "A" se desenha e é preenchido,
 * o arco do sorriso aparece, o nome sobe, a barra carrega e a página surge.
 * Não roda com movimento reduzido (decisão tomada no <head>, antes da pintura).
 */
export const INTRO_SCRIPT = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro')}}catch(e){}`;

export function Intro() {
  return (
    <div aria-hidden className="intro-overlay">
      <div className="intro-lockup flex flex-col items-center">
        <svg viewBox={`0 0 ${LOGO.symbol.width} ${LOGO.symbol.height}`} className="h-20 w-auto sm:h-24">
          <path className="intro-arc" pathLength={1} d={LOGO.arc} fill="none" stroke="var(--color-salvia)" strokeWidth={LOGO.arcWidth + 4} />
          <path className="intro-a" pathLength={1} d={LOGO.symbol.a} />
        </svg>
        <span className="mt-5 block overflow-hidden pb-[0.12em]">
          <span className="intro-word block font-display text-[2.75rem] font-light leading-none text-grafite">Aurévia</span>
        </span>
        <span className="mt-7 block h-px w-36 overflow-hidden rounded-full bg-grafite/10">
          <span className="intro-bar block h-full w-full origin-left bg-verde" />
        </span>
      </div>
    </div>
  );
}
