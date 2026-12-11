import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { structure } from "@/content/structure";
import { DragGallery } from "./DragGallery";

export function Structure() {
  return (
    <section id="estrutura" aria-labelledby="estrutura-title" className="relative overflow-hidden py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[80rem] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          tag="Estrutura"
          id="estrutura-title"
          lines={[
            <>
              Um espaço feito para <em className="text-verde">acalmar.</em>
            </>,
          ]}
        />
      </div>

      <DragGallery
        items={structure.map(({ title, text }) => ({ title, text }))}
        photos={structure.map((s) => (
          <Photo
            key={s.image}
            id={s.image}
            sizes="(min-width: 1024px) 52rem, 86vw"
            className="aspect-[4/5] rounded-[2rem] sm:aspect-[3/2]"
            imgClassName="transition-transform duration-[1.4s] ease-[var(--ease-calma)] group-hover:scale-[1.03]"
          />
        ))}
      />
    </section>
  );
}
