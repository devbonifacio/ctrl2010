import type { Missao } from "./tipos";
import { fimDoBody, linhaDe } from "./linhas";

// Missão do Módulo 1: "Página da Padaria do Zé" (título, parágrafo, lista de pães e imagem).
// Por enquanto o BugStudio abre direto nela; na Fase 7 ela passa a chegar por e-mail no Correio.

// Texto de um elemento, sem espaços sobrando
const texto = (el: Element | null) => (el?.textContent ?? "").trim();

export const MISSAO_PADARIA: Missao = {
  id: "padaria",
  titulo: "Página da Padaria do Zé",
  cliente: "Seu Zé da Padaria",
  briefing:
    "Quero uma página com o nome da padaria, um texto falando que é a melhor do bairro, uma lista dos pães e uma foto. Pago bem (em XP)!",
  // Precisa saber: parágrafo (1.2), título (1.3), imagem (1.5) e lista (1.6)
  licoesNecessarias: ["1.2", "1.3", "1.5", "1.6"],
  email: {
    assunto: "Preciso de um site urgente!!!",
    corpo: [
      "Olá, {nome}! Me indicaram você.",
      "Sou o Zé, dono da melhor padaria do bairro, e quero uma página na internet. Preciso de:",
      "• um título grandão com o nome da padaria;\n• um textinho dizendo que é a melhor do bairro;\n• a lista dos meus pães (pelo menos 3!);\n• uma foto dos pães, com descrição.",
      "Pago bem (em XP)! Abre o BugStudio e mãos à obra.",
      "Abraço do Zé, que tá com a massa no ponto.",
    ],
  },
  agradecimento: {
    assunto: "RE: Preciso de um site urgente!!!",
    corpo: [
      "{nome}, ficou LINDO! Minha neta mostrou a página pra turma toda do bairro.",
      "Já tá vindo gente perguntar do pão de queijo. Vou até guardar um quentinho pra você!",
      "Valeu mesmo, craque. Do seu amigo Zé.",
    ],
  },
  codigoInicial: `<html>
  <head>
    <title>Padaria do Zé</title>
  </head>
  <body>
    <!-- Monte a página da padaria aqui dentro -->

  </body>
</html>
`,
  objetivos: [
    {
      id: "titulo",
      descricao: "Um título <h1> com o nome da padaria",
      teste: (doc) => texto(doc.querySelector("h1")).length > 0,
      dicas: {
        pista: "Todo site começa com um título grandão. Qual tag do HTML faz o título principal da página? Dá uma olhada na lição dos títulos! :)",
        linha: (l) => linhaDe(l, "<h1") || fimDoBody(l),
        fantasma: ["<h1>", "Padaria do Zé", "</h1>"],
      },
    },
    {
      id: "paragrafo",
      descricao: "Um parágrafo <p> com texto",
      teste: (doc) => [...doc.querySelectorAll("p")].some((p) => texto(p).length > 0),
      dicas: {
        pista: "Falta o textinho dizendo que essa é a melhor padaria do bairro. Parágrafo de texto é com qual tag? Ela é só uma letra. ;)",
        linha: (l) => linhaDe(l, "<p") || fimDoBody(l),
        fantasma: ["<p>", "A melhor padaria do bairro!", "</p>"],
      },
    },
    {
      id: "lista",
      descricao: "Uma lista <ul> com 3 ou mais pães (<li>)",
      teste: (doc) => [...doc.querySelectorAll("ul")].some((ul) => ul.querySelectorAll("li").length >= 3),
      dicas: {
        pista: "A lista de pães usa duas tags: uma que abraça a lista inteira e outra pra cada item. Você precisa de 3 itens, mano!",
        linha: (l) => linhaDe(l, "<ul") || fimDoBody(l),
        fantasma: [
          "<ul>",
          "<li>", "Pão francês", "</li>",
          "<li>", "Pão de queijo", "</li>",
          "<li>", "Bolo de fubá", "</li>",
          "</ul>",
        ],
      },
    },
    {
      id: "imagem",
      descricao: "Uma imagem <img> com src e alt",
      teste: (doc) => {
        const img = doc.querySelector("img");
        return !!img && !!img.getAttribute("src")?.trim() && !!img.getAttribute("alt")?.trim();
      },
      dicas: {
        pista: "A foto usa uma tag que não precisa de fechamento. Ela leva dois atributos: o caminho da imagem (src) e a descrição dela (alt). Tem que ter os dois!",
        linha: (l) => linhaDe(l, "<img") || fimDoBody(l),
        fantasma: [
          "<img",
          { texto: 'src="pao.jpg"', feito: /src\s*=\s*["'][^"']+["']/i },
          { texto: 'alt="Pães fresquinhos"', feito: /alt\s*=\s*["'][^"']+["']/i },
          ">",
        ],
      },
    },
  ],
  xp: 100,
};
