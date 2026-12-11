# Decisões do projeto

## Direção visual

Clínica clara e serena, como um caderno de bem-estar: fundo off-white em todas as seções, muito respiro e o verde profundo reservado para o que pede ação (CTA, faixa em loop, cartão de destaque e rodapé). Nada de azul e branco clínico.

A pesquisa partiu de sites de clínicas odontológicas premium. Deles veio a **mecânica** (como as coisas se movem e se organizam), nunca o visual, que é todo próprio da Aurévia:

- tipografia editorial em itálico e lista de tratamentos em linhas, com a foto flutuando e seguindo o mouse;
- header em pílula flutuante e hero com a figura recortada saindo de uma moldura orgânica;
- faixa em loop, FAQ em caixas em duas colunas e rodapé com o nome gigante cortado.

Um slider de antes e depois ficou de fora de propósito: com fotos ilustrativas, ele mostraria um resultado clínico inventado.

## Marca

- **Símbolo:** o "A" da Cormorant Garamond sem a barra (ela é um contorno separado na fonte, então foi só removê-la), com um arco sálvia no lugar. O arco é desenhado **por baixo** das hastes, com as pontas escondidas dentro delas, para parecer que o sorriso nasce do próprio "A".
- **Wordmark:** "Aurévia" com o A em arco e "odontologia" em DM Sans, com espaçamento ajustado para ficar centralizado sob o nome.
- Tudo convertido em curvas pelo script `scripts/brand/build-brand.py` (fontTools + HarfBuzz para o kerning), o que gera os SVGs claro/escuro/símbolo, o favicon e os caminhos usados no React.
- No fundo claro, o arco sálvia é decorativo. O nome legível é o texto em grafite.

## Cores e contraste

- Texto em grafite `#252D29` sobre off-white. Textos secundários com no mínimo 75% de opacidade.
- O sálvia nunca é usado para texto pequeno sobre o claro. No rodapé verde, ele aparece nos títulos de coluna, com contraste de cerca de 4,6:1.
- Erros de formulário em `#A4452C`, que passa AA sobre branco.

## Animações (só CSS + um IntersectionObserver)

- **Abertura:** o "A" se desenha em traço, é preenchido, o arco aparece, o nome sobe e a barra carrega. Depois a camada some com um leve desfoque. Não roda com movimento reduzido.
- **Hero:** o disco de luz se abre, o contorno em pétalas se desenha, a figura sobe devagar e o anel tracejado gira a cada 80 s. No celular a figura vem antes do texto e se dissolve na base.
- **Recorte do hero:** `scripts/recorte-hero.py` tira o fundo branco da foto, trata o halo claro em volta do cabelo e salva um PNG transparente; o `npm run images` mantém a transparência (entrada com `alpha: true`).
- **Títulos:** linhas sobem por máscara. **Fotos:** revelação por recorte com zoom leve.
- **Clínica:** a foto larga se abre das laterais conforme entra na tela (scroll-driven animation; quando o navegador não suporta, a foto fica parada).
- **Especialidades:** a foto segue o cursor com `requestAnimationFrame` e variáveis CSS, sem re-renderizar o React. Ela se inclina levemente conforme a velocidade do mouse. Pelo teclado, a foto vai para a linha focada.
- **Formulário:** o cartão flutua e inclina em 3D seguindo o mouse (fica parado com o calendário aberto). A opção escolhida é preenchida a partir do centro com um pequeno salto.
- **CTA principal:** cor sólida, faixa de luz atravessando no hover e anel girando na borda, sempre ativo.
- `prefers-reduced-motion` desliga abertura, loop, inclinação, revelações e transições.

## Conversão

- "Agendar avaliação" em cada linha de especialidade já seleciona o tratamento no formulário (evento `aurevia:tratamento`).
- O formulário tem duas etapas: interesse, data e período; depois nome, WhatsApp e observações. Ele valida, aplica máscara no telefone, gera a mensagem e, com `demoMode`, só mostra o texto.
- O calendário é próprio: domingos e dias passados ficam bloqueados, funciona pelo teclado e fecha ao clicar fora.

## Desempenho

- Server components por padrão. As fotos das especialidades e da galeria são renderizadas no servidor e passadas prontas para os componentes client, então o navegador não recebe os dados de todas as imagens.
- Fontes locais com `next/font`. Imagens AVIF/WebP via `next/image` com placeholder blur.

## Resultados

- **Lighthouse (build de produção):** mobile 90–91 em desempenho e 100 em acessibilidade, boas práticas e SEO; desktop 100 em tudo. No mobile, o que segura a nota é a abertura: o título do hero (o maior elemento da primeira tela) só aparece quando ela termina, então o LCP fica em ~3,5 s. Sem a abertura, o LCP cairia para ~1,1 s. A lista de horários do agendamento foi reestruturada (ícone dentro do `<dt>`) para passar na regra de listas de definição.
- **Conteúdo fictício:** equipe com nomes inventados e sem registro profissional (CRO), sem certificações nem resultados clínicos.
