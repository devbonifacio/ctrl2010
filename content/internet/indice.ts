// O "índice" do Buscaí: a lista de páginas que o buscador conhece.
// Tudo aqui é fictício (paródia). Nenhuma marca real.
// Cada página tem palavras-chave: é com elas que a busca decide o que mostrar.

export type PaginaIndexada = {
  titulo: string;
  endereco: string; // endereço fake (sem http://)
  resumo: string; // o trechinho de texto embaixo do título
  palavras: string[]; // palavras-chave (sem acento, minúsculas)
};

export const INDICE: PaginaIndexada[] = [
  {
    titulo: "Como instalar o jQuery na minha página? [RESOLVIDO] - StackUnderflow",
    endereco: "stackunderflow.com/pergunta/instalar-jquery",
    resumo: "Pergunta: baixei o jQuery mas nada funciona! Resposta aceita: você só precisa de UMA linha <script> dentro do <head>...",
    palavras: ["jquery", "instalar", "script", "biblioteca", "baixar", "funciona", "head"],
  },
  {
    titulo: "jQuery: escreva menos, faça mais - jquery-docs",
    endereco: "jquery.org.fake",
    resumo: "A biblioteca JavaScript mais popular da web! Baixe a versão 1.4.2 e copie a linha <script> pra usar no seu site.",
    palavras: ["jquery", "biblioteca", "javascript", "script", "download", "baixar", "js"],
  },
  {
    titulo: "Tag <img> - W3Escola",
    endereco: "w3escola.com/html/img",
    resumo: "A tag <img> coloca imagens na página. Não esqueça do atributo alt para descrever a imagem!",
    palavras: ["html", "img", "imagem", "foto", "tag", "alt", "src"],
  },
  {
    titulo: "Listas com <ul> e <li> - W3Escola",
    endereco: "w3escola.com/html/listas",
    resumo: "Como criar listas com marcadores usando <ul> e cada item com <li>. Exemplos prontos pra copiar.",
    palavras: ["html", "lista", "listas", "ul", "li", "ol", "marcadores", "itens", "tag"],
  },
  {
    titulo: "Links com <a href> - W3Escola",
    endereco: "w3escola.com/html/links",
    resumo: "Como criar links pra outras páginas com a tag <a> e o atributo href. Sem aspas o navegador se perde!",
    palavras: ["html", "link", "links", "href", "a", "tag", "ancora", "pagina"],
  },
  {
    titulo: "Como centralizar uma div? [RESOLVIDO] - StackUnderflow",
    endereco: "stackunderflow.com/pergunta/centralizar-div",
    resumo: "A pergunta mais antiga da internet. Resposta aceita: margin: 0 auto; e uma largura definida.",
    palavras: ["css", "centralizar", "div", "margin", "auto", "meio", "alinhar"],
  },
  {
    titulo: "Cores em CSS: nomes, hexadecimal e rgb - W3Escola",
    endereco: "w3escola.com/css/cores",
    resumo: "red, #ff0000 ou rgb(255,0,0)? Tudo sobre como pintar o seu site.",
    palavras: ["css", "cor", "cores", "color", "hexadecimal", "rgb", "background", "fundo"],
  },
  {
    titulo: "10 dicas pra ficar PROFISSIONAL em HTML (a 7 vai te surpreender!!!) - BlogDoDev2010",
    endereco: "blogdodev2010.com/10-dicas-html",
    resumo: "Você é o visitante número 1.000.000! Clique aqui pra ler as dicas que os programadores não querem que você saiba.",
    palavras: ["html", "dicas", "blog", "tutorial", "profissional", "iniciante", "programador"],
  },
  {
    titulo: "Tutorial jQuery: fazendo imagens se mexerem - BlogDoDev2010",
    endereco: "blogdodev2010.com/tutorial-jquery",
    resumo: "Passo a passo pra fazer sua galeria de fotos ficar animada, com direito a efeito fade. Funciona até no navegador antigo!",
    palavras: ["jquery", "tutorial", "galeria", "animacao", "animada", "efeito", "fade", "imagens", "blog"],
  },
];
