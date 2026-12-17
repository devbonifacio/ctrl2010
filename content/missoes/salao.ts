import type { Missao } from "./tipos";
import { fimDoBody, linhaDe } from "./linhas";

// Missão 2: "Site do Salão da Dona Lúcia". Usa título, subtítulo, parágrafo, lista e LINK (lições 1.2, 1.3, 1.4 e 1.6).

const texto = (el: Element | null) => (el?.textContent ?? "").trim();

export const MISSAO_SALAO: Missao = {
  id: "salao",
  titulo: "Site do Salão da Dona Lúcia",
  cliente: "Dona Lúcia do Salão",
  briefing:
    "Quero o nome do salão, um subtítulo com o meu lema, um texto de boas-vindas, a lista dos serviços e um link pra minha página de contato.",
  licoesNecessarias: ["1.2", "1.3", "1.4", "1.6"],
  email: {
    assunto: "Site pro meu salão, meu bem!",
    corpo: [
      "Oi, {nome}, tudo bem? Aqui é a Lúcia, do Salão da Dona Lúcia.",
      "A Dona Marlene me falou que você faz sites lindos aqui pro bairro. Eu também quero um, meu bem!",
      "• o nome do salão bem grandão;\n• um subtítulo com o meu lema;\n• um textinho de boas-vindas pras clientes;\n• a lista dos serviços (corte, escova, manicure...);\n• um link pra minha página de contato.",
      "Capricha que eu pago em XP e ainda faço uma escova de graça! Beijinhos.",
    ],
  },
  agradecimento: {
    assunto: "RE: Site pro meu salão, meu bem!",
    corpo: [
      "{nome}, que perfeição! As clientes estão todas clicando no link de contato.",
      "Agenda lotada até o fim do mês. Você manda muito em tecnologia!",
      "Beijinhos da Lúcia. A escova continua de pé, viu?",
    ],
  },
  codigoInicial: `<html>
  <head>
    <title>Salão da Dona Lúcia</title>
  </head>
  <body>
    <!-- Monte a página do salão aqui dentro -->

  </body>
</html>
`,
  objetivos: [
    {
      id: "titulo",
      descricao: "Um título <h1> com o nome do salão",
      teste: (doc) => texto(doc.querySelector("h1")).length > 0,
      dicas: {
        pista: "O nome do salão é o título principal da página. Qual tag faz o título maior de todos? É um H com um número. :)",
        linha: (l) => linhaDe(l, "<h1") || fimDoBody(l),
        fantasma: ["<h1>", "Salão da Dona Lúcia", "</h1>"],
      },
    },
    {
      id: "subtitulo",
      descricao: "Um subtítulo <h2> com o lema do salão",
      teste: (doc) => texto(doc.querySelector("h2")).length > 0,
      dicas: {
        pista: "O lema vai num título menorzinho, logo abaixo do principal. Se o maior é o h1, qual será o próximo da fila?",
        linha: (l) => linhaDe(l, "<h2") || fimDoBody(l),
        fantasma: ["<h2>", "Beleza com carinho", "</h2>"],
      },
    },
    {
      id: "paragrafo",
      descricao: "Um parágrafo <p> de boas-vindas",
      teste: (doc) => [...doc.querySelectorAll("p")].some((p) => texto(p).length > 0),
      dicas: {
        pista: "Falta o textinho de boas-vindas pras clientes. Parágrafo de texto é com a tag de uma letra só. ;)",
        linha: (l) => linhaDe(l, "<p") || fimDoBody(l),
        fantasma: ["<p>", "Seja muito bem-vinda ao nosso salão!", "</p>"],
      },
    },
    {
      id: "lista",
      descricao: "Uma lista <ul> com 3 ou mais serviços (<li>)",
      teste: (doc) => [...doc.querySelectorAll("ul")].some((ul) => ul.querySelectorAll("li").length >= 3),
      dicas: {
        pista: "Os serviços vão numa lista com bolinhas: uma tag abraça a lista e outra marca cada serviço. Precisa de 3 serviços!",
        linha: (l) => linhaDe(l, "<ul") || fimDoBody(l),
        fantasma: [
          "<ul>",
          "<li>", "Corte", "</li>",
          "<li>", "Escova", "</li>",
          "<li>", "Manicure", "</li>",
          "</ul>",
        ],
      },
    },
    {
      id: "link",
      descricao: "Um link <a> com href e texto clicável",
      teste: (doc) => [...doc.querySelectorAll("a")].some((a) => !!a.getAttribute("href")?.trim() && texto(a).length > 0),
      dicas: {
        pista: "Link é a tag de uma letra que começa com A. O endereço de destino vai no atributo href, e o texto que a pessoa clica fica entre a tag que abre e a que fecha.",
        linha: (l) => linhaDe(l, "<a ") || linhaDe(l, "<a>") || fimDoBody(l),
        fantasma: [
          "<a",
          { texto: 'href="contato.html"', feito: /href\s*=\s*["'][^"']+["']/i },
          ">",
          "Fale comigo",
          "</a>",
        ],
      },
    },
  ],
  xp: 150,
};
