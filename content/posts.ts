// Blog posts. Add a new object at the top of the list to publish an article.
// Each block of `body` is a paragraph, a subheading, a list, a quote or code.

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "code"; lang?: string; code: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // YYYY-MM-DD
  category: string;
  minutes: number;
  body: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: "codigo-que-se-entiende",
    title: "Escribir código que otra persona entienda a la primera",
    excerpt:
      "Nombres honestos, funciones pequeñas y menos magia: los hábitos que más me han ayudado a escribir código mantenible.",
    date: "2026-11-20",
    category: "Buenas prácticas",
    minutes: 5,
    body: [
      {
        type: "p",
        text: "El código se escribe una vez y se lee decenas de veces. Por eso, cuando reviso mi trabajo, la pregunta que más me hago no es si funciona, sino si alguien más podría cambiarlo sin miedo.",
      },
      { type: "h2", text: "Nombres que dicen la verdad" },
      {
        type: "p",
        text: "Un buen nombre ahorra un comentario. Si una función se llama getUser pero además guarda en caché y envía un evento, el nombre está mintiendo. Prefiero nombres largos y exactos a nombres cortos y ambiguos.",
      },
      {
        type: "code",
        lang: "ts",
        code: "// Antes\nfunction proc(d: Data) { /* ... */ }\n\n// Después\nfunction calculateMonthlyInvoiceTotal(invoice: Invoice) { /* ... */ }",
      },
      { type: "h2", text: "Funciones que hacen una cosa" },
      {
        type: "p",
        text: "Cuando una función necesita la palabra “y” para describirse, suele ser momento de dividirla. Las piezas pequeñas se prueban, se reutilizan y se entienden mejor.",
      },
      { type: "h2", text: "Menos magia, más explícito" },
      {
        type: "ul",
        items: [
          "Evito abstracciones antes de tener tres casos reales que las justifiquen.",
          "Prefiero un poco de repetición a una dependencia confusa.",
          "Dejo por escrito el porqué de las decisiones que no son obvias.",
        ],
      },
      {
        type: "quote",
        text: "Cualquier tonto puede escribir código que una computadora entienda. Los buenos programadores escriben código que los humanos entienden.",
      },
    ],
  },
  {
    slug: "aprender-una-tecnologia-nueva",
    title: "Mi método para aprender una tecnología nueva",
    excerpt:
      "Documentación, un proyecto pequeño y explicarlo en voz alta: el ciclo que uso cada vez que tengo que aprender algo desde cero.",
    date: "2026-10-08",
    category: "Aprendizaje",
    minutes: 4,
    body: [
      {
        type: "p",
        text: "En desarrollo siempre hay algo nuevo que aprender: un framework, una base de datos, una herramienta del equipo. Con el tiempo he armado un pequeño método que me funciona.",
      },
      { type: "h2", text: "1. Leer la documentación oficial" },
      {
        type: "p",
        text: "Antes que un tutorial, leo la guía de inicio oficial completa. Me da el vocabulario correcto y la forma en que los autores piensan la herramienta.",
      },
      { type: "h2", text: "2. Construir algo pequeño y real" },
      {
        type: "p",
        text: "Un proyecto de fin de semana con un objetivo concreto enseña más que diez ejemplos copiados. Lo importante es que me obligue a resolver problemas que no estaban en el tutorial.",
      },
      { type: "h2", text: "3. Explicarlo" },
      {
        type: "p",
        text: "Si puedo explicárselo a un compañero, o escribirlo aquí, es que lo entendí. Si no, sé exactamente qué parte volver a estudiar.",
      },
    ],
  },
  {
    slug: "automatizar-procesos",
    title: "Lo que aprendí automatizando procesos de negocio",
    excerpt:
      "Antes de automatizar hay que entender. Lecciones sobre escuchar a los usuarios, medir y empezar por lo más simple.",
    date: "2026-08-14",
    category: "Experiencia",
    minutes: 6,
    body: [
      {
        type: "p",
        text: "Automatizar un proceso suena a un problema técnico, pero casi siempre empieza siendo un problema de personas: quién hace qué, cuándo y por qué.",
      },
      { type: "h2", text: "Observar antes de programar" },
      {
        type: "p",
        text: "Pasar un par de horas al lado de quien hace la tarea a mano revela pasos, excepciones y atajos que ningún documento menciona.",
      },
      { type: "h2", text: "Empezar por lo más simple" },
      {
        type: "ul",
        items: [
          "Automatiza el 80 % repetitivo y deja las excepciones para un humano.",
          "Entrega pronto y mejora con el uso real.",
          "Mide cuánto tiempo se ahorra: es el mejor argumento para el siguiente proyecto.",
        ],
      },
      {
        type: "p",
        text: "La mejor automatización es la que la gente adopta sin darse cuenta, porque simplemente les hace el día más fácil.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function sortedPosts() {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  return `${d} ${months[m - 1]} ${y}`;
}
