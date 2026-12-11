/**
 * Mapeamento das fotografias originais -> arquivos finais do site.
 *
 * - `source`: nome do arquivo em `fotos-originais/` (sem extensão; .png, .jpg, .jpeg ou .webp).
 *   Se a foto tiver outro nome, troque aqui.
 * - `output`: nome final em `public/images/`.
 * - `width` / `height`: dimensões finais (recorte "cover", sem distorção, filtro Lanczos).
 * - `position`: ponto focal do recorte (sharp: "centre", "north", "east", "attention"...).
 * - `alpha`: PNG com transparência; mantém a proporção e usa só a largura.
 *
 * Depois de colocar as fotos: npm run images
 */
const P = (name, width, height, position = "centre") => ({ source: name, output: `${name}.jpg`, width, height, position });

export const IMAGES = [
  // Hero: figura recortada (fundo transparente), gerada por scripts/recorte-hero.py
  { source: "av-hero-recorte", output: "av-hero.png", width: 1400, alpha: true },
  P("av-sobre", 2400, 1600),
  P("av-trat-preventiva", 1200, 1500),
  P("av-trat-clareamento", 1200, 1500, "east"),
  P("av-trat-ortodontia", 1200, 1500),
  P("av-trat-implante", 1200, 1500),
  P("av-trat-estetica", 1200, 1500),
  P("av-trat-reabilitacao", 1200, 1500, "north"),
  P("av-equipe-1", 1200, 1600, "north"),
  P("av-equipe-2", 1200, 1600, "north"),
  P("av-equipe-3", 1200, 1600, "north"),
  P("av-equipe-4", 1200, 1600, "north"),
  P("av-estrutura-recepcao", 2400, 1600),
  P("av-estrutura-consultorio", 2400, 1600),
  P("av-estrutura-equipamento", 2400, 1600),
  P("av-estrutura-detalhe", 2400, 1600),
  P("av-agendamento", 1600, 2000),
];
