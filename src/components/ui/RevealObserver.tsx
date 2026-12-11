"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal]:not(.is-in), [data-reveal-title]:not(.is-in), [data-reveal-clip]:not(.is-in)";

/** Um único IntersectionObserver para todas as revelações da página. */
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    const observe = () => document.querySelectorAll(SELECTOR).forEach((el) => io.observe(el));
    observe();
    // Conteúdo montado depois (ex.: troca de layout da galeria) também é observado
    const mo = new MutationObserver(observe);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
