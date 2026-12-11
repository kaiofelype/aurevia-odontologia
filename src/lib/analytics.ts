/**
 * Camada única de eventos. Funciona com GA4 (gtag), Google Tag Manager (dataLayer)
 * e Plausible — o que estiver carregado na página. Sem nenhum, não faz nada.
 */
type Props = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    plausible?: (event: string, options?: { props?: Props }) => void;
  }
}

export type AnalyticsEvent =
  | "cta_agendar"
  | "cta_tratamentos"
  | "agendamento_etapa_1"
  | "agendamento_enviado"
  | "whatsapp_click"
  | "faq_abrir"
  | "especialidade_agendar";

export function track(event: AnalyticsEvent, props: Props = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, props);
  window.dataLayer?.push({ event, ...props });
  window.plausible?.(event, { props });
}
