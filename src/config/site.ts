/**
 * Configuração central do site.
 * Tudo o que muda de um cliente para outro (nome, contato, endereço, horários,
 * redes sociais, integrações) está aqui. Textos de seções ficam em src/content/.
 */

const env = (key: string, fallback = "") => process.env[key] ?? fallback;

export const siteConfig = {
  name: "Aurévia Odontologia",
  shortName: "Aurévia",
  description:
    "Clínica de saúde bucal e estética dental com atendimento humanizado e planejamento individual. Agende sua avaliação pelo WhatsApp.",
  url: env("NEXT_PUBLIC_SITE_URL", "https://aurevia-odontologia.vercel.app").replace(/\/$/, ""),
  locale: "pt_BR",

  /** Projeto conceitual: exibe o aviso no rodapé e impede o envio real ao WhatsApp. */
  demoMode: env("NEXT_PUBLIC_DEMO_MODE", "true") !== "false",
  noIndex: env("NEXT_PUBLIC_NOINDEX", "false") === "true",

  contact: {
    /** Somente números, com DDI e DDD. Ex.: 5511999999999 */
    whatsapp: "5511900000000",
    phoneDisplay: "(11) 90000-0000",
    email: "contato@aurevia.com.br",
  },

  address: {
    street: "Rua das Magnólias, 218",
    district: "Jardins",
    city: "São Paulo",
    state: "SP",
    postalCode: "01420-000",
    country: "BR",
    mapsUrl: "",
  },

  hours: [
    { days: "Segunda a sexta", time: "8h — 20h" },
    { days: "Sábado", time: "8h — 13h" },
    { days: "Domingo", time: "Fechado" },
  ],

  /**
   * Mesmos horários em formato de máquina, para o status "Aberto agora".
   * Dias: 0 = domingo ... 6 = sábado.
   */
  schedule: [
    { days: [1, 2, 3, 4, 5], open: "08:00", close: "20:00" },
    { days: [6], open: "08:00", close: "13:00" },
  ],
  timeZone: "America/Sao_Paulo",

  /** Opções do formulário de agendamento. */
  booking: {
    periods: ["Manhã", "Tarde", "Noite"],
    /** Dias da semana sem atendimento (0 = domingo). */
    closedWeekdays: [0],
    closedNote: "Não atendemos aos domingos.",
  },

  social: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "Facebook", href: "https://facebook.com/" },
  ],

  analytics: {
    gaId: env("NEXT_PUBLIC_GA_ID"),
    gtmId: env("NEXT_PUBLIC_GTM_ID"),
    plausibleDomain: env("NEXT_PUBLIC_PLAUSIBLE_DOMAIN"),
  },

  credits: { label: "Projeto conceitual de demonstração", author: "Kaio Felype" },
} as const;

export type SiteConfig = typeof siteConfig;

export const navigation = [
  { id: "sobre", label: "A clínica" },
  { id: "especialidades", label: "Especialidades" },
  { id: "equipe", label: "Equipe" },
  { id: "estrutura", label: "Estrutura" },
  { id: "duvidas", label: "Dúvidas" },
] as const;
