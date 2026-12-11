import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pillars = [
  { title: "Escuta primeiro", text: "Toda consulta começa por entender você: rotina, receios e o que deseja para o seu sorriso." },
  { title: "Sem pressa", text: "Explicamos cada etapa e respeitamos o seu tempo de decisão. Nada é feito no escuro." },
  { title: "Saúde que dura", text: "Estética com base em saúde: tratamentos pensados para hoje e para os próximos anos." },
];

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="relative pb-4 pt-14 sm:pt-16 lg:pt-20">
      <div className="mx-auto max-w-[80rem] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          tag="A clínica"
          id="sobre-title"
          lines={[
            <>
              Um lugar para cuidar do sorriso <em className="text-verde">com calma.</em>
            </>,
          ]}
          className="max-w-[56rem]"
        />

        <div className="mt-10 grid gap-8 border-t border-bege pt-8 sm:grid-cols-3 sm:gap-8 lg:mt-12">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <span className="text-sm tabular-nums text-grafite/60">0{i + 1}</span>
              <h3 className="mt-3 text-[2rem] font-normal italic">{p.title}</h3>
              <p className="mt-3 max-w-[22rem] text-grafite/80">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-[90rem] px-3 sm:px-5 lg:mt-14">
        <Photo
          id="av-sobre"
          sizes="(min-width: 1440px) 1400px, 98vw"
          className="scroll-widen aspect-[4/5] rounded-[2rem] sm:aspect-[16/9] lg:aspect-[21/9]"
        />
      </div>
    </section>
  );
}
