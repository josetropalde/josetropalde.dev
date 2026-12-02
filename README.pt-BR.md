<div align="center">

**Documentação:** [English](README.md) | Português (Brasil)

# josetropalde.dev — Portfólio como projeção de dados

**Um portfólio estático e bilíngue (EN/PT) em Next.js em que cada página é gerada a partir de um único registro de carreira privado: nenhum conteúdo escrito à mão, design flat garantido no código e um currículo A4 de uma página que imprime direto do navegador.**

![Next.js](https://img.shields.io/badge/Next.js-16_App_Router-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-7_strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4_%40theme-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-69_testes-6E9F18?style=flat-square&logo=vitest&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

## Visão geral

Este repositório é o meu site pessoal, no ar em **https://josetropalde.dev**. Ele apresenta meu trabalho como **AI Engineer e Full-Stack Engineer** para dois públicos: quem quer ler sobre os projetos e recrutadores que precisam dos fatos em 30 segundos.

O site **não tem conteúdo escrito à mão**. Todo nome, cargo, bullet, skill e projeto vem de `content/`, uma projeção pública de um registro de carreira privado. O registro mora em um repositório privado separado e chega aqui por pull request. O site é, portanto, um renderizador: se um fato não está no registro, ele não aparece no site.

As regras que mantêm o site honesto estão no código, não dependem de disciplina:

- só aparecem skills com pelo menos uma prova;
- todo bullet de experiência precisa apontar para uma entrada de "brag", um registro datado de algo que eu fiz;
- só trabalho entregue ganha destaque.

**O objetivo é mostrar engenharia de produto e front-end em uma base de código pequena e real: pipeline de conteúdo, design system, acessibilidade, i18n e CSS de impressão, tudo gerado estaticamente e testado.**

## Arquitetura

```mermaid
flowchart TD
    subgraph Private[1. Registro privado — career-private]
        A[record/ JSON + entradas de brag] --> B[publish.py: projeção pública]
    end

    subgraph Site[2. Este repositório]
        B -- pull request --> C[content/portfolio.json + content/brag/entries/*.md]
        C --> D[lib/content.ts: parse, localize, withFallbacks]
        P[lib/placeholders.ts — temporário] --> D
        D --> E[Seletores: selectedWork, provenSkills, stackSplit...]
        E --> F[lib/view.ts: dados de cada componente, por idioma]
        T[app/tokens.css — @theme] --> G
        F --> G[Server components: páginas + componentes compartilhados]
    end

    subgraph Build[3. Build, verificações e deploy]
        G --> H[next build: SSG, cada rota x en/pt]
        H --> I[CI: lint de design, typecheck, Vitest, build]
        I --> J[Vercel: josetropalde.dev]
    end
```

O fluxo tem três etapas:

- **Registro → conteúdo:** um script no repositório privado transforma o registro completo em um subconjunto público (`portfolio.json` e as entradas de brag em Markdown) e abre um PR aqui. O CI roda nesse PR como em qualquer outro, então uma mudança de conteúdo que quebra uma regra nunca vai para o ar.
- **Conteúdo → páginas:** `lib/content.ts` lê o JSON e os arquivos de brag e aplica as traduções em português (`i18n.pt`). Enquanto o registro ainda não tem os campos opcionais do design, eles vêm dos placeholders. Seletores e `lib/view.ts` preparam os dados de cada página.
- **Páginas → site:** cada rota é gerada estaticamente nos dois idiomas, verificada no CI e publicada na Vercel.

## Como eu construí

### 1. Fiz do registro a única fonte da verdade

`content/portfolio.json` guarda:

- perfil e links;
- skills, cada uma com `proof`;
- experiência, formação e certificações;
- artifacts (os projetos).

Cada experiência lista seus `highlights` como referências, por exemplo `brag/entries/2026-12-02.md#multitenant-migration`.

`parseBrag()` lê os arquivos de brag em Markdown e transforma cada seção `### <a id="..."></a>Título` em uma conquista com impacto, skills e a linha em português.

Os campos de texto podem ter um objeto `i18n.pt`. `localize(obj, locale)` aplica esse objeto sobre a base em inglês, então a tradução fica ao lado do fato que ela traduz.

### 2. Transformei as regras de conteúdo em seletores

O site nunca decide o que é verdade, apenas filtra:

| Seletor           | Regra                                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------------------------------ |
| `selectedWork`    | Home e currículo mostram só trabalho `shipped` que não seja repositório de estudo, do mais profundo ao menos       |
| `listedProjects`  | `/projetos` mostra trabalhos entregues e estudos, com os `featured` primeiro                                       |
| `provenSkills`    | Skill com `proof` vazio não existe no site                                                                         |
| `stackSplit`      | "Stack do dia a dia" são as skills provadas pelos highlights do emprego **atual**; o resto vai para "também uso"    |
| `projectCategory` | `category` ou, se não houver, derivada: `kind: study` → Estudos, `lane[0]: ai-engineer` → IA, senão Full-stack |

Um teste garante que todo highlight de experiência aponta para uma entrada de brag real e que o registro não tem marcadores `[ask]`/`[measure]` pendentes.

### 3. Planejei para dados ausentes: placeholders em um único arquivo

O novo design precisa de campos que o registro ainda não tem: o texto do Sobre, a estante de livros, o FAQ de recrutador e o texto dos estudos de caso. Em vez de espalhar texto falso pelas páginas, `withFallbacks(record)` preenche esses campos a partir de **`lib/placeholders.ts`**, o único arquivo onde texto `[entre colchetes]` é permitido.

A função devolve a lista dos placeholders usados, e o `npm test` imprime essa lista, então eu sempre sei o que ainda falta no registro. Quando um campo chega ao `portfolio.json`, o valor do registro passa a valer e o placeholder pode ser apagado.

### 4. Fiz dos tokens de design os únicos estilos possíveis

`app/tokens.css` declara todas as cores, fontes, tamanhos, raios e espaçamentos de letra dentro do `@theme static` do Tailwind v4. Cada token vira um utilitário, como `bg-green-pastel`, `text-ink-soft`, `rounded-card` e `text-h2`.

A paleta e as sombras padrão do Tailwind estão desligadas (`--color-*: initial`, `--shadow-*: initial`). Por isso, `bg-white` ou `shadow-lg` nem geram CSS.

Além disso, `scripts/check-design.mjs` (`npm run lint`) varre `app/`, `components/` e `lib/` e falha quando encontra:

- cor hex solta;
- sombra ou gradiente;
- classe de cor padrão do Tailwind.

O design é **100% flat**: tinta azul-marinho em textos e bordas, com verde, amarelo e azul em tons pastel, médio e forte. `lib/family.ts` traduz cada família de cor em nomes de classe literais, para o Tailwind conseguir detectá-los.

### 5. Montei as páginas com componentes compartilhados e acessíveis

Todas as páginas são server components. Existem só três pequenas partes no cliente:

- os filtros de projetos (`aria-pressed`);
- o botão de copiar e-mail (`navigator.clipboard`, com confirmação via `aria-live` e `mailto:` de reserva);
- o botão de imprimir.

A navegação marca a página atual com `aria-current`, e a troca EN/PT mantém você na mesma página. Outros cuidados de acessibilidade:

- link "pular para o conteúdo";
- HTML semântico (`nav`, `main`, `article`, `dl`, `ol`);
- anel de foco de 3px, amarelo sobre os blocos escuros;
- formas decorativas com `aria-hidden`;
- alvos de toque de 44px ou mais (botões com 52px);
- animação de hover desligada com `prefers-reduced-motion`.

### 6. Imprimi o currículo a partir dos mesmos dados

`/curriculo` renderiza uma folha A4 (`CvSheet`, 794×1123 px = 210×297 mm a 96 dpi) a partir do mesmo registro usado na página de recrutadores. O CSS de impressão (`@page A4`, `print-color-adjust: exact`) esconde tudo menos a folha, então **Ctrl+P gera exatamente uma página A4, colorida**, nos dois idiomas.

As linhas em português são mais longas, por isso os bullets por cargo têm limite por idioma (`BULLETS = { en: [3, 3, 2], pt: [2, 1, 1] }`). Um teste confere esses limites com o registro real.

## Páginas

Todas as rotas usam os mesmos slugs em português nos dois idiomas: `/en/sobre` e `/pt/sobre`.

| Rota               | Conteúdo                                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------- |
| `/[locale]`        | Abertura com selo de disponibilidade e cartão de código, 3 projetos, estante, faixa de contato    |
| `/projetos`        | Todos os projetos com filtros (Todos / IA / Full-stack / Estudos) e card de destaque              |
| `/projetos/[slug]` | Estudo de caso: ficha (papel, período, stack, links), imagem, artigo, próximo projeto             |
| `/sobre`           | Apresentação, espaço para foto com iniciais, texto longo                                          |
| `/leituras/[slug]` | Resenha: capa, veredito, autor, tempo de leitura, artigo, outras leituras                         |
| `/curriculo`       | Currículo A4 para imprimir; "Baixar PDF" só aparece se existir `resume_pdf`                       |
| `/contato`         | Cards de e-mail, GitHub e LinkedIn; prazo de resposta, fuso e cidade                              |
| `/recrutadores`    | Resumo e fatos rápidos, copiar e-mail, destaques, stack, linha do tempo, projetos, FAQ            |

Links antigos para `/[locale]/resume` redirecionam de forma permanente para `/curriculo`. `sitemap.ts` lista todas as rotas, projetos e livros com as versões em cada idioma.

## Estrutura do projeto

```text
josetropalde.dev/
├── .github/workflows/ci.yml        # lint, typecheck, testes e build em cada PR
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx              # fontes (next/font), header, footer, JSON-LD
│   │   ├── page.tsx                # Home
│   │   ├── projetos/  (page.tsx, [slug]/page.tsx)
│   │   ├── leituras/[slug]/page.tsx
│   │   ├── sobre/ · curriculo/ · contato/ · recrutadores/
│   ├── globals.css                 # base, foco, CSS de impressão
│   ├── tokens.css                  # tokens de design (@theme static)
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── books/      (BookCover, Shelf)
│   ├── cards/      (ProjectCard, InfoCards)
│   ├── client/     (ProjectsExplorer, CopyEmailButton, PrintButton)
│   ├── cv/         (CvSheet)
│   ├── layout/     (Header, Footer, NavLink)
│   ├── shapes/     (HeroComposition, Thumb)
│   ├── ui/         (Button, Tag, Icon, Logo, BackLink)
│   ├── CtaBand.tsx
│   └── ReadingArticle.tsx
├── content/                        # gerado, chega por PR — não editar à mão
│   ├── portfolio.json
│   └── brag/entries/*.md
├── lib/
│   ├── content.ts                  # tipos, parser, localize, withFallbacks, seletores
│   ├── placeholders.ts             # o único arquivo com [colchetes]
│   ├── i18n.ts                     # rotas + todos os textos da interface em EN e PT
│   ├── view.ts · meta.ts · family.ts
├── scripts/
│   ├── check-design.mjs            # npm run lint
│   └── design-rules.mjs
├── next.config.ts                  # redirects, raiz do turbopack
├── vitest.config.ts                # projetos "unit" (node) e "dom" (jsdom)
└── package.json
```

Os testes ficam ao lado do código que cobrem (`*.test.ts` / `*.test.tsx`).

## Como rodar

### Pré-requisitos

- Node.js 22+ (o CI usa 22) e npm

### Instalar e rodar

```bash
npm install
npm run dev          # http://localhost:3000/pt
```

### Verificações

```bash
npm run lint         # regras de design: sem hex solto, sem sombra/gradiente, sem cores padrão do Tailwind
npm run typecheck    # tsc --noEmit
npm test             # Vitest (unit + dom); também lista os placeholders ainda em uso
npm run build        # build estático de todas as rotas nos dois idiomas
```

O CI roda esses quatro comandos a cada push na `main` e em todo pull request, inclusive nos PRs de conteúdo que vêm do registro privado.

### Atualizar o conteúdo

Mudanças de conteúdo passam pelo registro privado, nunca por `content/`. Para trocar um campo que ainda é placeholder, adicione-o ao registro com o mesmo formato (base em inglês e `i18n.pt`), publique e apague a entrada correspondente em `lib/placeholders.ts`.

| Campo                         | Formato                                                                                                                                                                                           |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `about`                       | `{ lead, body: Block[] }`                                                                                                                                                                         |
| `books[]`                     | `{ slug, title, author, status: reading\|read\|queue, color: green\|yellow\|blue\|neutral, cover_url?, page?, pages?, read_at? "YYYY-MM", verdict?: recommend\|worth\|not-for-me, note?, verdict_line?, reading_minutes?, body?: Block[] }` |
| `recruiter`                   | `{ hiring, calendar_url?, highlights[3]: {title, text}, faq[]: {q, a}, daily_stack?, also_stack? }`                                                                                               |
| `contact`                     | `{ response_time, timezone }`                                                                                                                                                                     |
| `artifacts[]` (campos extras) | `slug?, title?, category?: ai\|fullstack\|study, featured?, color?, year?, role?, period?, body?: Block[]`                                                                                        |
| `links.phone?`, `resume_pdf?` | Opcionais; "Baixar PDF" só aparece se existir `resume_pdf`                                                                                                                                        |

`Block` = `{ type: "h2" | "p" | "quote" | "figure", text }`.

## Testes

69 testes em dois projetos do Vitest:

| Projeto | Ambiente                  | Cobre                                                                                                                                                                                     |
| ------- | ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `unit`  | Node                      | Parser de brag, `localize`, placeholders, seletores, paridade dos dicionários EN/PT, dados dos componentes, metadados, regras do lint de design, cobertura do sitemap e verificações no `content/` **real** |
| `dom`   | jsdom + Testing Library   | Filtros de projetos, copiar e-mail (sucesso e fallback), `aria-current` e troca de idioma, botões, cards, barra de progresso de leitura, blocos de artigo, limite de bullets do currículo no registro real |

## Decisões de design e trade-offs

| Decisão                                                    | Por que escolhi                                                          | Trade-off                                                                     |
| ---------------------------------------------------------- | ------------------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| Um registro privado, projeção pública por PR               | Uma fonte da verdade; PR e CI funcionam como etapa de publicação         | Dois repositórios e um script de publicação para manter                       |
| Regras de conteúdo no código (prova, brag, só entregues)   | O site não consegue afirmar o que o registro não comprova                | Trabalho real fica escondido até ser documentado no registro                  |
| Placeholders em um só arquivo, listados pelos testes       | Dá para construir as páginas antes do conteúdo, sem texto falso espalhado | O texto de placeholder aparece no site até o registro ser atualizado         |
| Tokens no `@theme` do Tailwind, padrões desligados         | Cor fora da paleta ou sombra não podem ser escritas por engano           | Toda cor nova precisa virar token antes                                       |
| Lint de design próprio em vez de ESLint                    | O `typescript-eslint` ainda não suporta TypeScript 7                     | Sem regras gerais de lint para JS/React por enquanto                          |
| Mesmos slugs em português nos dois idiomas                 | Segue o design; uma árvore de rotas; troca de idioma trivial             | As URLs em inglês ficam em português                                          |
| SSG completo, server components, três partes no cliente    | Páginas rápidas e cacheáveis, quase sem JavaScript                       | Toda mudança de conteúdo exige novo build (ok para um fluxo via PR)           |
| Folha A4 de tamanho fixo com limite de bullets por idioma  | A impressão sai em exatamente uma página, colorida, com os mesmos dados  | A folha corta sem avisar se o conteúdo crescer; os limites precisam de ajuste |

## Limitações conhecidas

Este é um site pessoal, não um CMS.

- **Os placeholders ainda estão no ar:** Sobre, estante, destaques e FAQ de recrutador, dados de contato e texto dos estudos de caso vêm de `lib/placeholders.ts` até o registro ter esses campos.
- **A folha do currículo corta:** o que não cabe na folha A4 fica escondido, sem quebra de página. Um teste confere os limites de bullets, mas não a altura renderizada.
- **Sem testes de renderização das páginas:** as páginas são server components assíncronos. Elas são cobertas pelo build, que pré-renderiza todas as rotas, e pelos testes dos seus componentes e dados, mas não são renderizadas nos testes.
- **Sem ESLint:** só a verificação de design roda como lint, até o `typescript-eslint` suportar TypeScript 7.
- **Sem auditorias automáticas de acessibilidade ou visuais:** Lighthouse e comparação de screenshots ainda são manuais.

## Próximos passos possíveis

1. Levar todos os placeholders para o registro privado e apagar `lib/placeholders.ts`.
2. Gerar o PDF do currículo (`resume_pdf`) no build.
3. Adicionar Playwright para testes ponta a ponta: impressão em uma página A4, navegação por teclado, sem rolagem horizontal em 360px.
4. Rodar o Lighthouse CI (acessibilidade ≥ 95) na Home, em Projetos e em Recrutadores.
5. Voltar com o ESLint quando o `typescript-eslint` suportar TypeScript 7.
6. Escrever os ADRs: (1) um registro JSON como única fonte da verdade; (2) registro privado, site público, PR como etapa de publicação.

## O que eu aprendi

- **Tratar o site como projeção de dados** elimina uma classe inteira de problemas: nada de página desatualizada, nada de afirmação sem prova, e traduções ao lado dos fatos.
- **Restrição no código vale mais que guia de estilo.** Uma paleta impossível de quebrar e um lint que derruba o build mantêm o design consistente melhor que qualquer checklist de revisão.
- **Planejar para dados ausentes é uma funcionalidade.** Um único arquivo de placeholders, listado pelos testes, me deixou construir todas as páginas antes de o conteúdo existir, sem perder a conta do que é provisório.
- **Impressão é uma mídia de verdade.** Chegar a exatamente uma página A4 em dois idiomas exigiu medição: folha de tamanho fixo, CSS só para impressão e limites por idioma.

A principal lição é que **quando conteúdo, design e regras têm cada um uma única fonte, o código quase só precisa sair do caminho, e os testes podem verificar os dados reais, não só as funções.**

---

<div align="center">

Feito com **Next.js, TypeScript e Tailwind CSS**, com conteúdo gerado a partir de um registro de carreira privado.

</div>
