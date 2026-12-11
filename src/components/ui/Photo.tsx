import Image from "next/image";
import { photo, type ImageKey } from "@/content/images";
import { cn } from "@/lib/cn";

type PhotoProps = {
  id: ImageKey;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** Preenche o contêiner (que precisa ter posição e tamanho definidos). */
  fill?: boolean;
};

/** next/image com placeholder blur, alt e dimensões vindos do registro de imagens. */
export function Photo({ id, sizes, className, imgClassName, priority, fill = true }: PhotoProps) {
  const p = photo(id);
  return (
    <div className={cn("relative overflow-hidden bg-bege", className)}>
      {fill ? (
        <Image
          src={p.src}
          alt={p.alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          blurDataURL={p.blurDataURL}
          className={cn("object-cover", imgClassName)}
        />
      ) : (
        <Image
          src={p.src}
          alt={p.alt}
          width={p.width}
          height={p.height}
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          blurDataURL={p.blurDataURL}
          className={cn("h-auto w-full", imgClassName)}
        />
      )}
    </div>
  );
}
