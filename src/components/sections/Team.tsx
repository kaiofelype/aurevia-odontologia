import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { team } from "@/content/team";

export function Team() {
  return (
    <section id="equipe" aria-labelledby="equipe-title" className="relative py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[80rem] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          tag="Equipe"
          id="equipe-title"
          align="center"
          lines={[
            <>
              Especialistas que <em className="text-verde">escutam.</em>
            </>,
          ]}
        />

        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:mt-12 lg:grid-cols-4 lg:gap-x-8">
          {team.map((m, i) => (
            <li key={m.name} className={i % 2 === 1 ? "lg:mt-10" : undefined}>
              <Reveal delay={i * 0.1} className="group">
                <div className="relative">
                  <div
                    aria-hidden
                    className="absolute inset-0 translate-x-2 translate-y-2 rounded-b-[1.75rem] rounded-t-full border border-salvia transition-transform duration-700 ease-[var(--ease-calma)] group-hover:translate-x-3 group-hover:translate-y-3"
                  />
                  <Photo
                    id={m.image}
                    sizes="(min-width: 1024px) 18rem, 45vw"
                    className="relative aspect-[3/4] rounded-b-[1.75rem] rounded-t-full"
                    imgClassName="transition-transform duration-[1.2s] ease-[var(--ease-calma)] group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="mt-6 text-[1.625rem] font-normal leading-tight sm:text-[1.875rem]">{m.name}</h3>
                <p className="mt-1 text-[0.9375rem] text-grafite/75">{m.area}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
