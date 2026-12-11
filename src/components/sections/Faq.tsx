import { SectionHeading } from "@/components/ui/SectionHeading";
import { faq } from "@/content/faq";
import { FaqList } from "./FaqList";

export function Faq() {
  return (
    <section id="duvidas" aria-labelledby="duvidas-title" className="relative py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[80rem] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          tag="Dúvidas frequentes"
          id="duvidas-title"
          lines={[
            <>
              Antes da sua <em className="text-verde">primeira visita.</em>
            </>,
          ]}
        />
        <FaqList items={faq} />
      </div>
    </section>
  );
}
