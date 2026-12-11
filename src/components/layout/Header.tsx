"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation, siteConfig } from "@/config/site";
import { Wordmark } from "@/components/ui/Logo";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { ButtonArrow, buttonClass } from "@/components/ui/Button";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

/** Cabeçalho em pílula flutuante. O logo só entra depois que o hero sai de cena. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      setPastHero(window.scrollY > window.innerHeight * 0.7);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Destaca no menu a seção visível
  useEffect(() => {
    // Inclui o hero: no topo, nenhum item do menu fica destacado
    const sections = ["inicio", ...navigation.map((n) => n.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Menu mobile: trava a rolagem, fecha no Esc e mantém o foco dentro do painel
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const items = [toggleRef.current, ...panelRef.current.querySelectorAll<HTMLElement>("a, button")].filter(
          Boolean,
        ) as HTMLElement[];
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const showLogo = pastHero || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        data-scrolled={scrolled || open ? "true" : "false"}
        className="header-pill relative z-50 mx-auto flex h-14 items-center justify-between gap-2 rounded-full pl-5 pr-1.5 sm:pl-6 lg:w-fit lg:pl-1.5"
      >
        <a
          href="#inicio"
          aria-label={`${siteConfig.name} — início`}
          tabIndex={showLogo ? 0 : -1}
          className={cn(
            "block shrink-0 overflow-hidden transition-[opacity,transform,filter,max-width,margin] duration-700 ease-[var(--ease-calma)]",
            showLogo
              ? "opacity-100 lg:mx-3 lg:max-w-[7rem]"
              : "pointer-events-none translate-y-1 opacity-0 blur-[2px] lg:max-w-0",
          )}
        >
          <Wordmark className="w-[6.75rem] max-w-none" />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={cn(
                    "relative inline-flex h-10 items-center rounded-full px-3.5 text-[0.9375rem] transition-colors duration-300",
                    active === item.id ? "bg-verde/8 text-verde" : "text-grafite/80 hover:bg-verde/5 hover:text-grafite",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#agendar"
            onClick={() => track("cta_agendar", { origem: "header" })}
            className={buttonClass("primary", "min-h-11 pl-5 pr-2 max-sm:hidden")}
          >
            Agendar avaliação
            <ButtonArrow />
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="grid size-12 place-items-center rounded-full text-grafite transition-colors hover:bg-verde/8 lg:hidden"
          >
            {open ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="menu-mobile"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="anim-fade fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-off px-6 pb-10 pt-28 lg:hidden"
        >
          <nav aria-label="Menu mobile">
            <ol>
              {navigation.map((item, i) => (
                <li key={item.id} className="anim-in border-b border-bege" style={{ ["--d" as string]: `${0.05 + i * 0.05}s` }}>
                  <a href={`#${item.id}`} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-4">
                    <span className="text-sm tabular-nums text-grafite/60">0{i + 1}</span>
                    <span className="font-display text-[2.5rem] font-light leading-none text-grafite">{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="anim-in mt-10 space-y-5" style={{ ["--d" as string]: "0.35s" }}>
            <OpenStatus className="text-grafite/80" />
            <a
              href="#agendar"
              onClick={() => {
                setOpen(false);
                track("cta_agendar", { origem: "menu_mobile" });
              }}
              className={buttonClass("primary", "w-full")}
            >
              Agendar uma avaliação
              <ButtonArrow />
            </a>
            <p className="text-[0.9375rem] text-grafite/75">
              {siteConfig.address.street} · {siteConfig.address.district}
              <br />
              {siteConfig.hours[0].days}, {siteConfig.hours[0].time}
            </p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
