"use client";

import { useEffect, useState } from "react";
import { openStatus, type OpenStatus as Status } from "@/lib/hours";
import { cn } from "@/lib/cn";

/** Selo "Aberto agora" calculado no navegador (evita divergência com o HTML estático). */
export function OpenStatus({ className, dark }: { className?: string; dark?: boolean }) {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const update = () => setStatus(openStatus());
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  if (!status) return null;
  return (
    <p className={cn("anim-fade inline-flex items-center gap-2 text-sm font-medium", className)}>
      <span aria-hidden className="relative flex size-2">
        {status.open ? <span className="absolute inset-0 animate-respira rounded-full bg-[#5f8f58]" /> : null}
        <span className={cn("relative size-2 rounded-full", status.open ? "bg-[#4a7a44]" : dark ? "bg-off/40" : "bg-grafite/35")} />
      </span>
      {status.label}
    </p>
  );
}
