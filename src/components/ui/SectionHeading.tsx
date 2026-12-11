import { cn } from "@/lib/cn";
import { RevealTitle } from "./Reveal";

/** Selo em pílula + título com revelação por máscara. */
export function SectionHeading({
  tag,
  lines,
  id,
  className,
  dark,
  align = "left",
}: {
  tag: string;
  lines: React.ReactNode[];
  id: string;
  className?: string;
  dark?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      <p data-reveal="" className={cn("tag", dark && "tag-dark")}>
        {tag}
      </p>
      <RevealTitle
        id={id}
        lines={lines}
        className={cn("mt-6 text-[clamp(2.5rem,5.2vw,4.75rem)] font-light", dark ? "text-off" : "text-grafite")}
      />
    </div>
  );
}
