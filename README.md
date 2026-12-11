# Aurévia Odontologia

Landing page **conceitual** de uma clínica odontológica: saúde bucal, estética dental e atendimento humanizado. O objetivo é levar o visitante a **agendar uma avaliação pelo WhatsApp**.

**Ver o site:** [aurevia-odontologia.vercel.app](https://aurevia-odontologia.vercel.app)

> Projeto de portfólio. A clínica não existe: nomes, retratos, telefone e endereço são fictícios, e as fotografias são ilustrativas. O modo demonstração vem ligado: o formulário mostra a mensagem, mas não abre o WhatsApp.

![Hero no desktop](docs/screenshots/desktop-hero.jpg)

| Tablet | Celular |
|---|---|
| ![Hero no tablet](docs/screenshots/tablet-hero.jpg) | ![Hero no celular](docs/screenshots/mobile-hero.jpg) |

## Destaques

- Abertura com o logo se desenhando, hero com a figura recortada saindo de uma moldura orgânica e animações delicadas, todas em CSS.
- Agendamento em duas etapas, com calendário próprio, validação e máscara de telefone, que monta a mensagem pronta para o WhatsApp.
- Logotipo próprio convertido em curvas (SVG claro, escuro e símbolo), favicon e imagem Open Graph gerados por script.
- Acessível: HTML semântico, navegação por teclado, contraste AA e respeito a `prefers-reduced-motion`.
- Lighthouse no build de produção: desktop 100 nas quatro categorias; celular 90+ em desempenho e 100 em acessibilidade, boas práticas e SEO.

## Tecnologias

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · lucide-react · sharp (só no script de imagens).
Sem biblioteca de animação: tudo em CSS, com o mínimo de JavaScript.

## Rodar no computador

Precisa do Node.js 20.9 ou mais novo.

```bash
npm install
```

```bash
npm run dev
```

Abra http://localhost:3000. Para testar a versão de produção:

```bash
npm run build && npm start
```

## Fotografias

As fotos otimizadas já estão em `public/images/`. Para trocar alguma:

1. Coloque a original em `fotos-originais/` (pasta fora do repositório).
2. Confira o nome no campo `source` em `scripts/images.config.mjs`.
3. Rode:

```bash
npm run images
```

O script recorta cada foto no tamanho certo (sem distorcer), converte para JPG 90% sRGB em `public/images/` e atualiza `src/content/images.generated.ts`. Se precisar ampliar alguma foto, a tabela final mostra a ampliação.

**Foto do hero (recortada):** se a foto vier com fundo branco, rode antes `python3 scripts/recorte-hero.py "fotos-originais/NOME.png"` (precisa de numpy, pillow e scipy). Ele gera `av-hero-recorte.png` com fundo transparente.

## Personalizar para um cliente

| O quê | Onde |
|---|---|
| Nome, WhatsApp, telefone, e-mail, endereço, horários, redes, modo demonstração | `src/config/site.ts` |
| Especialidades, equipe, estrutura, perguntas frequentes | `src/content/*.ts` |
| Textos alternativos das fotos | `src/content/images.ts` |
| Cores e fontes | `@theme` em `src/app/globals.css` |
| Logo (SVG em curvas) | `scripts/brand/build-brand.py` gera `public/brand/` e `src/components/ui/logo-paths.ts` |

Para o formulário enviar de verdade: troque o número em `site.ts` e defina `NEXT_PUBLIC_DEMO_MODE=false`.

## Variáveis de ambiente

Copie `.env.example` para `.env.local` e preencha o que precisar:

- `NEXT_PUBLIC_SITE_URL`: endereço público (Open Graph, sitemap).
- `NEXT_PUBLIC_DEMO_MODE`: `true` (padrão) só mostra a mensagem; `false` abre o WhatsApp.
- `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`: analytics (opcional).
- `NEXT_PUBLIC_NOINDEX`: `true` esconde o site dos buscadores.

Eventos medidos: `cta_agendar`, `cta_tratamentos`, `especialidade_agendar`, `agendamento_etapa_1`, `agendamento_enviado`, `faq_abrir`, `whatsapp_click`.

## Publicar

**Vercel:** importe o repositório em vercel.com/new. O `vercel.json` já configura o build. Adicione as variáveis de ambiente no painel.

**Cloudflare Pages:** use o adaptador OpenNext (`@opennextjs/cloudflare`), seguindo o guia oficial de Next.js na Cloudflare, e configure as mesmas variáveis.

## Estrutura

```
src/
  app/            layout, página, SEO (sitemap, robots, manifest, OG)
  components/
    layout/       Header, Footer, Intro, dados estruturados, analytics
    sections/     Hero, About, Specialties, Team, Structure, Faq, Booking
    ui/           Logo, botões, revelação, foto, calendário, status "Aberto agora"
  config/site.ts  dados comerciais
  content/        textos das seções
  lib/            WhatsApp, analytics, horários
scripts/          otimização de imagens e geração da marca
```

Decisões de design e técnica: [docs/DECISOES.md](docs/DECISOES.md).

## Autor

Desenvolvido por **Kaio Felype**, desenvolvedor de landing pages.

