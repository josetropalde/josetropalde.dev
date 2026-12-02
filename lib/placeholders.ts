import type { About, Artifact, Block, Book, ContactInfo, Recruiter } from "./content";

const caseStudyEn: Block[] = [
  { type: "h2", text: "The challenge" },
  { type: "p", text: "[What the problem was, who suffered from it and what was at stake.]" },
  { type: "h2", text: "What I did" },
  { type: "p", text: "[Your main decisions: architecture, trade-offs, what you built with your own hands.]" },
  { type: "figure", text: "[Supporting image or GIF]" },
  { type: "h2", text: "Result" },
  { type: "p", text: "[The impact: what changed for people or for the business. Use real numbers if you have them.]" },
  { type: "h2", text: "What I learned" },
  { type: "p", text: "[One honest lesson you take to the next projects.]" },
];
const caseStudyPt: Block[] = [
  { type: "h2", text: "O desafio" },
  { type: "p", text: "[Qual era o problema, quem sofria com ele e o que estava em jogo.]" },
  { type: "h2", text: "O que eu fiz" },
  { type: "p", text: "[Suas decisões principais: arquitetura, trade-offs, o que você construiu com as próprias mãos.]" },
  { type: "figure", text: "[Imagem ou GIF de apoio]" },
  { type: "h2", text: "Resultado" },
  { type: "p", text: "[O impacto: o que mudou para as pessoas ou para o negócio. Use números reais, se tiver.]" },
  { type: "h2", text: "O que eu aprendi" },
  { type: "p", text: "[Uma lição honesta que você leva para os próximos projetos.]" },
];

const reviewEn: Block[] = [
  { type: "h2", text: "Why I picked up this book" },
  { type: "p", text: "[The context: who recommended it, what question you wanted to answer.]" },
  { type: "h2", text: "What stayed with me" },
  { type: "p", text: "[The main ideas in your own words and how they connect to your work.]" },
  { type: "quote", text: "[A short passage that stuck with you.]" },
  { type: "h2", text: "Who I would recommend it to" },
  { type: "p", text: "[The kind of person or career moment where this book makes the most sense.]" },
];
const reviewPt: Block[] = [
  { type: "h2", text: "Por que eu peguei esse livro" },
  { type: "p", text: "[O contexto: quem indicou, qual pergunta você queria responder.]" },
  { type: "h2", text: "O que ficou comigo" },
  { type: "p", text: "[As ideias principais com as suas palavras e como elas se conectam com o seu trabalho.]" },
  { type: "quote", text: "[Um trecho curto que marcou você.]" },
  { type: "h2", text: "Pra quem eu indicaria" },
  { type: "p", text: "[O tipo de pessoa ou o momento de carreira em que esse livro faz mais sentido.]" },
];

const book = (
  slug: string,
  status: Book["status"],
  color: Book["color"],
  extra: Partial<Book> = {},
): Book => ({
  slug,
  title: "[Book title]",
  author: "[Author]",
  status,
  color,
  verdict_line: "[Your verdict in one sentence: is the book worth it or not, and for whom.]",
  reading_minutes: 4,
  body: reviewEn,
  ...extra,
  i18n: {
    pt: {
      title: "[Título do livro]",
      author: "[Autor ou autora]",
      verdict_line: "[Seu veredito em uma frase: o livro vale ou não vale, e pra quem.]",
      body: reviewPt,
      ...extra.i18n?.pt,
    },
  },
});

export const placeholders: {
  project: Required<Pick<Artifact, "year" | "role" | "period" | "body">> & Pick<Artifact, "i18n">;
  books: Book[];
  about: About;
  recruiter: Recruiter;
  contact: ContactInfo;
} = {
  project: {
    year: "[year]",
    role: "[e.g. full-stack dev]",
    period: "[month/year – month/year]",
    body: caseStudyEn,
    i18n: { pt: { year: "[ano]", role: "[ex.: dev full-stack]", period: "[mês/ano – mês/ano]", body: caseStudyPt } },
  },

  books: [
    book("lendo-agora", "reading", "blue", {
      page: 120,
      pages: 300,
      note: "[One or two lines about why you chose this book and what you think so far.]",
      i18n: { pt: { note: "[Uma ou duas linhas sobre por que você escolheu esse livro e o que está achando até aqui.]" } },
    }),
    book("proximo-da-fila", "queue", "yellow"),
    book("livro-exemplo-1", "read", "green", { read_at: "2026-10", verdict: "recommend" }),
    book("livro-exemplo-2", "read", "yellow", { read_at: "2026-08", verdict: "worth" }),
    book("livro-exemplo-3", "read", "blue", { read_at: "2026-05", verdict: "not-for-me" }),
  ],

  about: {
    lead: "[An opening sentence: who you are, what you do and what excites you about the work.]",
    body: [
      { type: "h2", text: "How it all started" },
      { type: "p", text: "[How you got into programming: the first contact, the first project that worked, the moment it became a profession.]" },
      { type: "p", text: "[A second paragraph with a personal detail that makes the story yours: a hard choice, a career change, a person who made a difference.]" },
      { type: "h2", text: "What I do today" },
      { type: "p", text: "[Where you work or what kind of project you take, what you like building most and what people usually ask you for help with.]" },
      { type: "quote", text: "[One sentence that sums up how you think about your work.]" },
      { type: "h2", text: "Away from the code" },
      { type: "p", text: "[Hobbies, books, music, sport, coffee: what you do when the editor is closed.]" },
    ],
    i18n: {
      pt: {
        lead: "[Uma frase de abertura: quem você é, o que faz e o que te anima no trabalho.]",
        body: [
          { type: "h2", text: "Como tudo começou" },
          { type: "p", text: "[Conte como você chegou na programação: o primeiro contato, o primeiro projeto que deu certo, o momento em que virou profissão.]" },
          { type: "p", text: "[Um segundo parágrafo com um detalhe pessoal que torne a história sua: uma escolha difícil, uma mudança de área, uma pessoa que fez diferença.]" },
          { type: "h2", text: "O que eu faço hoje" },
          { type: "p", text: "[Onde você trabalha ou que tipo de projeto pega, o que mais gosta de construir e o que as pessoas costumam vir te pedir ajuda.]" },
          { type: "quote", text: "[Uma frase que resume como você pensa sobre o seu trabalho.]" },
          { type: "h2", text: "Fora do código" },
          { type: "p", text: "[Hobbies, livros, música, esporte, café: o que você faz quando o editor está fechado.]" },
        ],
      },
    },
  },

  recruiter: {
    hiring: "[Full-time · Contractor]",
    highlights: [
      { title: "[Highlight 1]", text: "[A concrete achievement, with context and result.]" },
      { title: "[Highlight 2]", text: "[What sets you apart: specialty, business domain, leadership.]" },
      { title: "[Highlight 3]", text: "[The kind of team and challenge you are looking for now.]" },
    ],
    faq: [
      { q: "Open to on-site work or relocation?", a: "[Your answer.]" },
      { q: "Salary expectations?", a: "[Range, or “I'd rather talk about the full package”.]" },
    ],
    i18n: {
      pt: {
        hiring: "[CLT · PJ]",
        highlights: [
          { title: "[Destaque 1]", text: "[Uma conquista concreta, com contexto e resultado.]" },
          { title: "[Destaque 2]", text: "[O que te diferencia: especialidade, domínio de negócio, liderança.]" },
          { title: "[Destaque 3]", text: "[O tipo de time e de desafio que você procura agora.]" },
        ],
        faq: [
          { q: "Aceita presencial ou mudança?", a: "[Sua resposta.]" },
          { q: "Pretensão salarial?", a: "[Faixa ou “prefiro conversar sobre o pacote completo”.]" },
        ],
      },
    },
  },

  contact: {
    response_time: "I reply within [2] business days",
    timezone: "Brasília time (UTC−3)",
    i18n: { pt: { response_time: "Respondo em até [2] dias úteis", timezone: "horário de Brasília" } },
  },
};
