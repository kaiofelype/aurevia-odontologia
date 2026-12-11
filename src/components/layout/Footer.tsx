import { navigation, siteConfig } from "@/config/site";
import { Logo, Wordmark } from "@/components/ui/Logo";
import { PrimaryCta } from "@/components/ui/Button";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { whatsappLink } from "@/lib/whatsapp";

export function Footer() {
  const { address, contact, hours, social } = siteConfig;
  const year = new Date().getFullYear();
  const col = "font-sans text-[0.8125rem] font-medium uppercase tracking-[0.14em] text-salvia";

  return (
    <footer className="relative overflow-hidden rounded-t-[2.5rem] bg-verde text-off">
      <div className="mx-auto max-w-[80rem] px-5 pt-14 sm:px-8 lg:px-12 lg:pt-16">
        <div className="flex flex-col gap-10 border-b border-off/12 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Logo tone="dark" className="w-48" />
            <p className="mt-8 max-w-[28rem] font-display text-[2.25rem] font-light leading-[1.1]">
              Seu sorriso merece <em>tempo</em> e cuidado.
            </p>
          </div>
          <PrimaryCta href="#agendar" origin="rodape" className="self-start bg-off/15 lg:self-auto">
            Agendar uma avaliação
          </PrimaryCta>
        </div>

        <div className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className={col}>Contato</h2>
            <ul className="mt-5 space-y-2 text-off/85">
              <li>
                <TrackedLink
                  event="whatsapp_click"
                  props={{ origem: "rodape" }}
                  href={whatsappLink(`Olá, ${siteConfig.shortName}! Gostaria de mais informações.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline tabular-nums"
                >
                  WhatsApp {contact.phoneDisplay}
                </TrackedLink>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="link-underline">
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className={col}>Endereço</h2>
            <p className="mt-5 text-off/85">
              {address.street}
              <br />
              {address.district}, {address.city} — {address.state}
              <br />
              <span className="tabular-nums">{address.postalCode}</span>
            </p>
          </div>
          <div>
            <h2 className={col}>Horários</h2>
            <ul className="mt-5 space-y-1 text-off/85">
              {hours.map((h) => (
                <li key={h.days}>
                  {h.days} · <span className="tabular-nums">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={col}>Navegação</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 text-off/85 lg:grid-cols-1">
              {navigation.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="link-underline">
                    {n.label}
                  </a>
                </li>
              ))}
              {social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-off/12 py-8 text-sm text-off/70 sm:flex-row sm:justify-between">
          <p>
            © {year} {siteConfig.name}
          </p>
          {siteConfig.demoMode ? (
            <p className="max-w-[40rem] sm:text-right">
              {siteConfig.credits.label} por {siteConfig.credits.author}. Nomes, retratos, contatos e endereço são fictícios.
            </p>
          ) : null}
        </div>
      </div>

      {/* Nome em escala gigante, cortado na base */}
      <div aria-hidden className="pointer-events-none -mb-[3.5vw] select-none px-3 opacity-[0.12] sm:px-5">
        <Wordmark tone="dark" className="w-full" />
      </div>
    </footer>
  );
}
