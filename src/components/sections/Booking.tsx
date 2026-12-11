import { Clock, MapPin, MessageCircle } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { siteConfig } from "@/config/site";
import { specialties } from "@/content/specialties";
import { BookingForm } from "./BookingForm";

export function Booking() {
  const { address, contact, hours } = siteConfig;
  return (
    <section id="agendar" aria-labelledby="agendar-title" className="relative py-14 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-[80rem] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <div className="lg:col-span-5">
          <SectionHeading
            tag="Agendamento"
            id="agendar-title"
            lines={[
              <>
                Agende sua <em className="text-verde">avaliação.</em>
              </>,
            ]}
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[26rem] text-grafite/80">
              Escolha o melhor dia e período. A mensagem chega pronta no nosso WhatsApp e confirmamos o horário com você.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-8 grid gap-6 border-t border-bege pt-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="relative pl-9">
                <dt className="font-medium">
                  <Clock aria-hidden className="absolute left-0 top-1 size-5 text-verde" strokeWidth={1.5} />
                  Horários
                </dt>
                {hours.map((h) => (
                  <dd key={h.days} className="text-[0.9375rem] text-grafite/80">
                    {h.days}: <span className="tabular-nums">{h.time}</span>
                  </dd>
                ))}
                <dd className="mt-2">
                  <OpenStatus className="text-grafite" />
                </dd>
              </div>
              <div className="relative pl-9">
                <dt className="font-medium">
                  <MapPin aria-hidden className="absolute left-0 top-1 size-5 text-verde" strokeWidth={1.5} />
                  Endereço
                </dt>
                <dd className="text-[0.9375rem] text-grafite/80">
                  {address.street}
                  <br />
                  {address.district}, {address.city} — {address.state}
                </dd>
              </div>
              <div className="relative pl-9">
                <dt className="font-medium">
                  <MessageCircle aria-hidden className="absolute left-0 top-1 size-5 text-verde" strokeWidth={1.5} />
                  WhatsApp e telefone
                </dt>
                <dd className="text-[0.9375rem] tabular-nums text-grafite/80">{contact.phoneDisplay}</dd>
              </div>
            </dl>
          </Reveal>

          <div data-reveal-clip="" className="relative mt-8 hidden overflow-hidden rounded-b-[2rem] rounded-t-full lg:block lg:max-w-[22rem]">
            <Photo id="av-agendamento" sizes="22rem" className="aspect-[4/5]" />
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-6">
          <Reveal delay={0.15} y={40}>
            <BookingForm treatments={["Avaliação geral", ...specialties.map((s) => s.name)]} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
