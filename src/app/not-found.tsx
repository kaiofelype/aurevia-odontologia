import { Wordmark } from "@/components/ui/Logo";
import { buttonClass } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="grid min-h-[100svh] place-items-center px-6 text-center">
      <div>
        <Wordmark className="mx-auto w-40" />
        <h1 className="mt-10 text-[clamp(2.5rem,6vw,4rem)] font-light">
          Página não <em className="text-verde">encontrada.</em>
        </h1>
        <p className="mt-4 text-grafite/80">O endereço pode ter mudado. Que tal voltar ao início?</p>
        <a href="/" className={buttonClass("primary", "mt-8")}>
          Voltar ao início
        </a>
      </div>
    </main>
  );
}
