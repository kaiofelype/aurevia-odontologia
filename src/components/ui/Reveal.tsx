import { cn } from "@/lib/cn";

/*
 * Revelação na rolagem sem JavaScript por elemento: o HTML sai do servidor com
 * atributos data-reveal e um único observador (RevealObserver) adiciona a classe
 * "is-in" quando o elemento entra na tela. A animação é CSS (ver globals.css).
 * Sem JavaScript, o conteúdo aparece normalmente.
 */

type RevealProps = React.HTMLAttributes<HTMLDivElement> & {
  delay?: number;
  y?: number;
  /** Anima no carregamento, sem esperar a rolagem (usar acima da dobra). */
  immediate?: boolean;
};

export function Reveal({ delay = 0, y = 24, immediate, style, className, children, ...rest }: RevealProps) {
  const attr = immediate ? { "data-reveal-now": "" } : { "data-reveal": "" };
  return (
    <div
      {...attr}
      className={className}
      style={{ ...style, ["--d" as string]: `${delay}s`, ["--y" as string]: `${y}px` }}
      {...rest}
    >
      {children}
    </div>
  );
}

/** Título com revelação por máscara, linha a linha. */
export function RevealTitle({
  lines,
  as: Tag = "h2",
  className,
  delay = 0,
  id,
  immediate,
}: {
  id?: string;
  immediate?: boolean;
  lines: React.ReactNode[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
}) {
  return (
    <Tag id={id} {...(immediate ? { "data-reveal-now": "" } : { "data-reveal-title": "" })} className={cn(className)}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <span className="block" style={{ ["--d" as string]: `${delay + i * 0.12}s` }}>
            {line}
            {/* Espaço para leitores de tela não colarem as linhas */}
            {i < lines.length - 1 ? " " : null}
          </span>
        </span>
      ))}
    </Tag>
  );
}
