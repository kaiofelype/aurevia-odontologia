import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { TrackedLink } from "./TrackedLink";

type Variant = "primary" | "outline" | "light";

const styles: Record<Variant, string> = {
  primary: "btn-wipe bg-verde text-off hover:bg-verde-escuro",
  outline: "border border-verde/25 text-verde hover:border-verde hover:bg-verde/5",
  light: "btn-wipe bg-off text-verde hover:bg-white",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(
    "group inline-flex min-h-13 items-center justify-center gap-3 rounded-full px-7 text-[0.9375rem] font-medium tracking-[0.01em] transition-colors duration-300",
    styles[variant],
    className,
  );
}

export function ButtonArrow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-7 place-items-center rounded-full bg-off/15 transition-transform duration-500 ease-[var(--ease-calma)] group-hover:rotate-45",
        className,
      )}
    >
      <ArrowUpRight className="size-4" strokeWidth={1.6} />
    </span>
  );
}

/** CTA principal com o anel girando na borda. */
export function PrimaryCta({
  href,
  children,
  className,
  origin = "hero",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  /** Onde o botão está (vai para o analytics). */
  origin?: string;
}) {
  return (
    <span className={cn("cta-ring", className)}>
      <TrackedLink href={href} event="cta_agendar" props={{ origem: origin }} className={buttonClass("primary", "w-full pr-3")}>
        {children}
        <ButtonArrow />
      </TrackedLink>
    </span>
  );
}
