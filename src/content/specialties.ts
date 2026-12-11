import type { ImageKey } from "./images";

export type Specialty = { name: string; text: string; image: ImageKey };

export const specialties: Specialty[] = [
  {
    name: "Odontologia preventiva",
    text: "Limpeza, check-up e orientação para manter a saúde da boca em dia, antes que um problema apareça.",
    image: "av-trat-preventiva",
  },
  {
    name: "Clareamento dental",
    text: "Dentes mais claros de forma segura e gradual, com acompanhamento para preservar o esmalte.",
    image: "av-trat-clareamento",
  },
  {
    name: "Ortodontia",
    text: "Aparelhos e alinhadores transparentes para alinhar o sorriso com conforto e discrição.",
    image: "av-trat-ortodontia",
  },
  {
    name: "Implantodontia",
    text: "Reposição de dentes perdidos com implantes planejados digitalmente, para mastigar e sorrir com firmeza.",
    image: "av-trat-implante",
  },
  {
    name: "Estética dental",
    text: "Facetas, lentes e ajustes de forma e cor que respeitam a harmonia natural do rosto.",
    image: "av-trat-estetica",
  },
  {
    name: "Reabilitação oral",
    text: "Tratamentos combinados para devolver função, conforto e confiança ao sorriso como um todo.",
    image: "av-trat-reabilitacao",
  },
];
