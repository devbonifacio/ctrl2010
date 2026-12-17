// Os sites fictícios da internet de 2010. Tudo paródia original: nada de marca real.
import type { Site } from "./tipos";

const SCRIPT_JQUERY = '<script src="http://jquery.org.fake/jquery-1.4.2.min.js"></script>';

// ===== StackUnderflow: o fórum de perguntas e respostas =====
const STACKUNDERFLOW: Site = {
  host: "stackunderflow.com",
  nome: "StackUnderflow",
  slogan: "Perguntas de programadores, respostas de programadores (e de uns palpiteiros)",
  tema: "forum",
  menu: [
    { texto: "Perguntas", endereco: "stackunderflow.com" },
    { texto: "Buscaí", endereco: "www.buscai.com" },
  ],
  paginas: {
    "": {
      titulo: "Perguntas recentes",
      blocos: [
        { t: "titulo", texto: "Perguntas recentes" },
        {
          t: "links",
          itens: [
            {
              texto: "Como instalar o jQuery na minha página? [RESOLVIDO]",
              endereco: "stackunderflow.com/pergunta/instalar-jquery",
              resumo: "42 votos · 2 respostas",
            },
            {
              texto: "Como centralizar uma div? [RESOLVIDO]",
              endereco: "stackunderflow.com/pergunta/centralizar-div",
              resumo: "1337 votos · 2 respostas",
            },
          ],
        },
      ],
    },
    "pergunta/instalar-jquery": {
      titulo: "Como instalar o jQuery na minha página? [RESOLVIDO]",
      blocos: [
        { t: "titulo", texto: "Como instalar o jQuery na minha página? [RESOLVIDO]" },
        {
          t: "pergunta",
          autor: "novatinho_2010",
          votos: 42,
          corpo: [
            { t: "p", texto: "Baixei o jQuery, coloquei um monte de código $(...) na minha página e NADA funciona! O que eu fiz de errado?? Socorro!!!" },
          ],
        },
        {
          t: "resposta",
          autor: "mestre_do_html",
          votos: 108,
          aceita: true,
          corpo: [
            { t: "p", texto: "Faltou avisar o navegador que o jQuery existe! Coloque UMA linha <script> dentro do <head>, ANTES do seu código:" },
            { t: "codigo", codigo: SCRIPT_JQUERY },
            {
              t: "explica",
              texto:
                "O que isso faz? A tag <script> com src manda o navegador baixar o arquivo do jQuery e carregar antes do resto. Sem essa linha, o $ não existe, e o navegador não entende o seu código.",
            },
          ],
        },
        {
          t: "resposta",
          autor: "palpiteiro99",
          votos: -3,
          aceita: false,
          corpo: [{ t: "p", texto: "Tenta reiniciar o computador. Se não resolver, formata. Sempre resolve. :P" }],
        },
      ],
    },
    "pergunta/centralizar-div": {
      titulo: "Como centralizar uma div? [RESOLVIDO]",
      blocos: [
        { t: "titulo", texto: "Como centralizar uma div? [RESOLVIDO]" },
        {
          t: "pergunta",
          autor: "perdido_no_css",
          votos: 1337,
          corpo: [{ t: "p", texto: "Já tentei de tudo e minha div não fica no meio da página. Como centralizar?" }],
        },
        {
          t: "resposta",
          autor: "css_ninja",
          votos: 999,
          aceita: true,
          corpo: [
            { t: "p", texto: "Dê uma largura pra ela e deixe as margens laterais automáticas:" },
            { t: "codigo", codigo: "div {\n  width: 300px;\n  margin: 0 auto;\n}" },
            {
              t: "explica",
              texto:
                "O que isso faz? O width define o tamanho da caixa. O margin: 0 auto manda o navegador repartir o espaço que sobra dos lados por igual, e a caixa fica no meio. Sem width, a div ocupa a linha toda e não tem o que centralizar.",
            },
          ],
        },
        {
          t: "resposta",
          autor: "tabeleiro",
          votos: 2,
          aceita: false,
          corpo: [{ t: "p", texto: "Usa uma tabela de 3 colunas e deixa a do meio com o conteúdo. Funciona desde 1999!" }],
        },
      ],
    },
  },
};

// ===== jquery-docs: a página da biblioteca =====
const JQUERY: Site = {
  host: "jquery.org.fake",
  nome: "jQuery",
  slogan: "Escreva menos, faça mais.",
  tema: "biblioteca",
  menu: [
    { texto: "Início", endereco: "jquery.org.fake" },
    { texto: "Buscaí", endereco: "www.buscai.com" },
  ],
  paginas: {
    "": {
      titulo: "jQuery: escreva menos, faça mais",
      blocos: [
        { t: "titulo", texto: "Baixe o jQuery 1.4.2" },
        { t: "p", texto: "O jQuery é uma biblioteca JavaScript que deixa tudo mais fácil: achar elementos, mudar a página, fazer animações. Pra usar no seu site, copie a linha abaixo e cole dentro do <head>:" },
        { t: "codigo", codigo: SCRIPT_JQUERY },
        { t: "titulo", texto: "Seu primeiro código" },
        { t: "p", texto: "Depois de instalar, esconda todos os parágrafos quando a página carregar:" },
        { t: "codigo", codigo: "$(document).ready(function () {\n  $('p').hide();\n});" },
        { t: "explica", texto: "O $(document).ready espera a página terminar de carregar. Dentro dele, $('p') acha todos os parágrafos e .hide() esconde eles." },
      ],
    },
  },
};

// ===== W3Escola: referência de HTML, CSS e JS =====
const W3ESCOLA: Site = {
  host: "w3escola.com",
  nome: "W3Escola",
  slogan: "Aprenda a web, um tutorial de cada vez.",
  tema: "referencia",
  menu: [
    { texto: "Início", endereco: "w3escola.com" },
    { texto: "<img>", endereco: "w3escola.com/html/img" },
    { texto: "Listas", endereco: "w3escola.com/html/listas" },
    { texto: "Links", endereco: "w3escola.com/html/links" },
    { texto: "Cores CSS", endereco: "w3escola.com/css/cores" },
  ],
  paginas: {
    "": {
      titulo: "W3Escola",
      blocos: [
        { t: "titulo", texto: "Tutoriais" },
        {
          t: "links",
          itens: [
            { texto: "HTML: a tag <img>", endereco: "w3escola.com/html/img", resumo: "Colocando imagens na página" },
            { texto: "HTML: listas com <ul> e <li>", endereco: "w3escola.com/html/listas", resumo: "Listas com marcadores" },
            { texto: "HTML: links com <a href>", endereco: "w3escola.com/html/links", resumo: "Levando o visitante pra outras páginas" },
            { texto: "CSS: cores", endereco: "w3escola.com/css/cores", resumo: "Pintando o seu site" },
          ],
        },
      ],
    },
    "html/img": {
      titulo: "HTML: a tag <img>",
      blocos: [
        { t: "titulo", texto: "A tag <img>" },
        { t: "p", texto: "A tag <img> coloca uma imagem na página. Ela não tem tag de fechamento. O src diz onde está a imagem e o alt descreve ela em texto (aparece se a imagem não carregar)." },
        { t: "codigo", codigo: '<img src="padaria.jpg" alt="Fachada da padaria">' },
        { t: "lista", itens: ["src: o endereço da imagem", "alt: o texto que descreve a imagem"] },
      ],
    },
    "html/listas": {
      titulo: "HTML: listas",
      blocos: [
        { t: "titulo", texto: "Listas com <ul> e <li>" },
        { t: "p", texto: "A <ul> cria uma lista com marcadores. Cada item vai dentro de uma tag <li>." },
        { t: "codigo", codigo: "<ul>\n  <li>Pão francês</li>\n  <li>Pão de queijo</li>\n  <li>Sonho</li>\n</ul>" },
        { t: "p", texto: "Quer números em vez de bolinhas? Troque <ul> por <ol>." },
      ],
    },
    "html/links": {
      titulo: "HTML: links",
      blocos: [
        { t: "titulo", texto: "Links com <a href>" },
        { t: "p", texto: "A tag <a> cria um link. O endereço de destino vai no atributo href, sempre entre aspas." },
        { t: "codigo", codigo: '<a href="http://www.buscai.com">Pesquise no Buscaí</a>' },
        { t: "p", texto: "O texto entre <a> e </a> é o que o visitante clica." },
      ],
    },
    "css/cores": {
      titulo: "CSS: cores",
      blocos: [
        { t: "titulo", texto: "Cores em CSS" },
        { t: "p", texto: "Dá pra escolher uma cor de três jeitos. Os três abaixo pintam de vermelho:" },
        { t: "codigo", codigo: "p { color: red; }\np { color: #ff0000; }\np { color: rgb(255, 0, 0); }" },
        { t: "p", texto: "Use background pra mudar a cor do fundo:" },
        { t: "codigo", codigo: "body { background: #fffbe6; }" },
      ],
    },
  },
};

// ===== BlogDoDev2010: o blog cheio de pop-ups =====
const BLOG: Site = {
  host: "blogdodev2010.com",
  nome: "BlogDoDev2010",
  slogan: "O blog #1 dos programadores do bairro!!!",
  tema: "blog",
  menu: [
    { texto: "Início", endereco: "blogdodev2010.com" },
    { texto: "Buscaí", endereco: "www.buscai.com" },
  ],
  paginas: {
    "": {
      titulo: "BlogDoDev2010",
      popup: true,
      blocos: [
        { t: "titulo", texto: "Posts novos" },
        {
          t: "links",
          itens: [
            { texto: "10 dicas pra ficar PROFISSIONAL em HTML", endereco: "blogdodev2010.com/10-dicas-html", resumo: "A número 7 vai te surpreender!!!" },
            { texto: "Tutorial jQuery: fazendo imagens se mexerem", endereco: "blogdodev2010.com/tutorial-jquery", resumo: "Galeria animada em 5 minutos" },
          ],
        },
      ],
    },
    "10-dicas-html": {
      titulo: "10 dicas pra ficar PROFISSIONAL em HTML",
      popup: true,
      blocos: [
        { t: "titulo", texto: "10 dicas pra ficar PROFISSIONAL em HTML" },
        { t: "destaque", texto: "Você é o visitante número 1.000.000! (ou quase)" },
        {
          t: "lista",
          itens: [
            "1. Sempre feche as suas tags.",
            "2. Use <h1> só uma vez por página.",
            "3. Coloque alt em toda imagem.",
            "4. Indente o código (dois espaços já ajudam).",
            "5. Dê nomes claros aos arquivos (foto1.jpg não ajuda ninguém).",
            "6. Teste em mais de um navegador.",
            "7. Leia o código dos sites que você gosta (a dica que vai te surpreender: é só ler mesmo!).",
            "8. Comente o código quando ficar confuso.",
            "9. Pesquise no Buscaí antes de desistir.",
            "10. Copiar código é ok, desde que você entenda o que copiou.",
          ],
        },
      ],
    },
    "tutorial-jquery": {
      titulo: "Tutorial jQuery: fazendo imagens se mexerem",
      popup: true,
      blocos: [
        { t: "titulo", texto: "Tutorial jQuery: fazendo imagens se mexerem" },
        { t: "p", texto: "Passo 1: instale o jQuery (a linha abaixo vai no <head>)." },
        { t: "codigo", codigo: SCRIPT_JQUERY },
        { t: "p", texto: "Passo 2: faça a imagem aparecer devagarinho com o efeito fade:" },
        { t: "codigo", codigo: "$(document).ready(function () {\n  $('img').hide().fadeIn(2000);\n});" },
        { t: "explica", texto: "O hide() esconde a imagem e o fadeIn(2000) faz ela aparecer aos poucos, durante 2000 milissegundos (2 segundos)." },
      ],
    },
  },
};

export const SITES: Site[] = [STACKUNDERFLOW, JQUERY, W3ESCOLA, BLOG];

export function acharSite(host: string): Site | undefined {
  return SITES.find((s) => s.host === host);
}
