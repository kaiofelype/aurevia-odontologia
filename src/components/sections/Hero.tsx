import Image from "next/image";
import { photo } from "@/content/images";
import { Logo, LogoMark } from "@/components/ui/Logo";
import { Reveal, RevealTitle } from "@/components/ui/Reveal";
import { PrimaryCta, buttonClass } from "@/components/ui/Button";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { specialties } from "@/content/specialties";

const hero = photo("av-hero");

/** Contorno orgânico em pétalas: r(θ) = R · (1 + a·cos(nθ)), levemente irregular. */
const PETALS = (() => {
  const n = 6;
  const pts: string[] = [];
  for (let i = 0; i <= 280; i++) {
    const t = (i / 280) * Math.PI * 2 - Math.PI / 2;
    const r = 40 * (1 + 0.1 * Math.cos(n * t + 0.5) + 0.025 * Math.sin(2 * t + 1));
    pts.push(`${(50 + r * Math.cos(t)).toFixed(2)} ${(50 + r * Math.sin(t)).toFixed(2)}`);
  }
  return `M${pts.join(" L")} Z`;
})();

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Halo suave de luz natural */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 size-[46rem] rounded-full bg-[radial-gradient(circle,rgb(221_213_200/0.7),transparent_65%)]"
      />

      <div className="relative mx-auto grid max-w-[80rem] items-center gap-10 px-5 pb-16 pt-28 sm:px-8 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pb-16 lg:pt-28">
        <div className="max-lg:text-center lg:col-span-6">
          <Reveal immediate delay={0.05}>
            <Logo className="mx-auto w-[min(78vw,22rem)] lg:mx-0 lg:w-[25rem]" />
          </Reveal>

          <RevealTitle
            as="h1"
            id="hero-title"
            immediate
            delay={0.25}
            lines={[
              "Seu melhor",
              <>
                <em className="text-verde">sorriso</em> começa
              </>,
              "aqui.",
            ]}
            className="mt-9 text-[clamp(2.75rem,5.6vw,5.25rem)] font-light leading-[1] text-grafite lg:mt-14"
          />

          <Reveal immediate delay={0.6}>
            <p className="mx-auto mt-7 max-w-[30rem] text-[1.125rem] lg:mx-0 leading-relaxed text-grafite/80">
              Saúde bucal e estética dental com tempo para ouvir, planejamento claro e a calma de um lugar sereno.
            </p>
          </Reveal>

          <Reveal immediate delay={0.75} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start">
            <PrimaryCta href="#agendar" className="sm:w-auto">
              Agendar uma avaliação
            </PrimaryCta>
            <TrackedLink href="#especialidades" event="cta_tratamentos" className={buttonClass("outline")}>
              Conhecer nossos tratamentos
            </TrackedLink>
          </Reveal>
        </div>

        {/* Figura recortada saindo de uma moldura orgânica (disco de luz atrás, contorno em pétalas que se desenha, anel tracejado girando devagar) */}
        <div className="hero-stage relative mx-auto aspect-[1/1.05] w-full max-w-[24rem] max-lg:order-first sm:max-w-[30rem] lg:col-span-6 lg:max-w-[min(32rem,calc((100svh-11rem)/1.05))] lg:-translate-y-6 lg:self-center lg:justify-self-end">
          <div aria-hidden className="absolute left-1/2 top-[56%] aspect-square w-[128%] -translate-x-1/2 -translate-y-1/2">
            <svg viewBox="0 0 100 100" className="size-full animate-spin-lento">
              <circle cx="50" cy="50" r="49.5" fill="none" stroke="var(--color-salvia)" strokeWidth="0.22" strokeDasharray="0.6 1.6" />
            </svg>
          </div>

          <div
            aria-hidden
            className="hero-disc absolute left-1/2 top-[56%] aspect-square w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_50%_45%,var(--color-off)_0%,rgb(165_181_160/0.28)_62%,rgb(165_181_160/0.5)_100%)]"
          />

          <svg
            aria-hidden
            viewBox="0 0 100 100"
            className="absolute left-1/2 top-[56%] aspect-square w-[118%] -translate-x-1/2 -translate-y-1/2 overflow-visible"
          >
            <path
              className="draw-line"
              pathLength={1}
              d={PETALS}
              fill="none"
              stroke="var(--color-salvia)"
              strokeWidth="1.5"
              strokeLinejoin="round"
              style={{ ["--d" as string]: "0.5s" }}
            />
          </svg>

          <Image
            src={hero.src}
            alt={hero.alt}
            width={hero.width}
            height={hero.height}
            priority
            sizes="(min-width: 1024px) 25rem, (min-width: 640px) 20rem, 70vw"
            className="hero-figure absolute bottom-0 left-1/2 h-[104%] w-auto max-w-none -translate-x-1/2 select-none"
          />

        </div>
      </div>

      {/* Faixa em loop com as especialidades */}
      <div className="marquee relative overflow-hidden bg-verde py-5 text-off">
        <div className="marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 items-center">
              {[...specialties, ...specialties].map((s, i) => (
                <li key={`${copy}-${i}`} className="flex items-center">
                  <span className="whitespace-nowrap px-8 font-display text-[1.75rem] font-light italic leading-none sm:text-[2rem]">
                    {s.name}
                  </span>
                  <LogoMark tone="dark" className="w-6 opacity-80" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
