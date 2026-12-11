import { IMAGE_DATA, type ImageKey } from "./images.generated";

/** Textos alternativos de cada fotografia (acessibilidade e SEO). */
const ALT: Record<ImageKey, string> = {
  "av-hero": "Mulher sorrindo de braços cruzados, com blusa clara",
  "av-sobre": "Recepção da clínica com madeira clara, poltronas bege, plantas e luz natural",
  "av-trat-preventiva": "Escova de bambu e fio dental sobre pedra clara, ao lado de um galho de eucalipto",
  "av-trat-clareamento": "Sorriso de dentes claros em close, sobre fundo branco",
  "av-trat-ortodontia": "Alinhador transparente em estojo minimalista sobre superfície bege",
  "av-trat-implante": "Mão de dentista com luva segurando um modelo odontológico",
  "av-trat-estetica": "Mulher de cabelos cacheados sorrindo com as mãos no rosto",
  "av-trat-reabilitacao": "Casal idoso rindo junto em ambiente claro",
  "av-equipe-1": "Retrato ilustrativo de dentista homem de jaleco off-white sobre fundo bege",
  "av-equipe-2": "Retrato ilustrativo de dentista mulher de jaleco verde-escuro sobre fundo bege",
  "av-equipe-3": "Retrato ilustrativo de dentista mulher de jaleco off-white sobre fundo bege",
  "av-equipe-4": "Retrato ilustrativo de dentista homem de jaleco off-white sobre fundo bege",
  "av-estrutura-recepcao": "Sala de espera com sofá bege, estante clara e plantas",
  "av-estrutura-consultorio": "Consultório com cadeira odontológica em tom sálvia e janela grande",
  "av-estrutura-equipamento": "Monitor com radiografia panorâmica dos dentes no consultório",
  "av-estrutura-detalhe": "Instrumentos odontológicos em bandeja de inox, com luz lateral",
  "av-agendamento": "Paciente na recepção acompanhando a agenda de horários com a atendente",
};

export type Photo = { src: string; width: number; height: number; blurDataURL: string; alt: string };

export function photo(key: ImageKey): Photo {
  return { ...IMAGE_DATA[key], alt: ALT[key] };
}

export type { ImageKey };
