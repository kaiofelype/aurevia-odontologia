"use client";

import { track, type AnalyticsEvent } from "@/lib/analytics";

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  event: AnalyticsEvent;
  props?: Record<string, string | number>;
};

/** Link comum que registra um evento de analytics ao ser clicado. */
export function TrackedLink({ event, props, onClick, ...rest }: Props) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        track(event, props);
        onClick?.(e);
      }}
    />
  );
}
