import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { specialties } from "@/content/specialties";
import { SpecialtiesList } from "./SpecialtiesList";

/**
 * Especialidades em lista editorial. No desktop, ao passar o mouse, a foto do
 * tratamento flutua no meio da lista e acompanha o cursor; no celular, cada
 * linha mostra a própria foto. As fotos são renderizadas aqui no servidor.
 */
export function Specialties() {
  return (
    <section id="especialidades" aria-labelledby="especialidades-title" className="relative py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[80rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            tag="Especialidades"
            id="especialidades-title"
            lines={[
              <>
                Tratamentos para cada <em className="text-verde">fase</em>
              </>,
              "do seu sorriso.",
            ]}
          />
          <Reveal delay={0.15}>
            <p className="max-w-[24rem] text-grafite/80 lg:pb-3">
              Do cuidado de rotina à reabilitação completa, sempre com um plano feito para você.
            </p>
          </Reveal>
        </div>

        <SpecialtiesList
          items={specialties.map(({ name, text }) => ({ name, text }))}
          previews={specialties.map((s) => (
            <Photo key={s.image} id={s.image} sizes="16rem" className="size-full" />
          ))}
          inline={specialties.map((s) => (
            <Photo key={s.image} id={s.image} sizes="(min-width: 640px) 40vw, 90vw" className="aspect-[16/11] rounded-[1.5rem]" />
          ))}
        />
      </div>
    </section>
  );
}
