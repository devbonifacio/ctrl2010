import type { Modulo } from "./tipos";

// Módulo 1: HTML, o esqueleto.
// Dica de manutenção: pra criar uma lição nova é só copiar um bloco e trocar os textos.

export const MODULO_1: Modulo = {
  id: "modulo1",
  titulo: "Módulo 1: HTML, o esqueleto",
  licoes: [
    {
      id: "1.1",
      titulo: "O que é HTML e a estrutura básica",
      oQueE:
        "HTML é a linguagem que monta o esqueleto de qualquer página da internet, igual a estrutura de uma casa antes da pintura. Ele usa etiquetas (tags) entre < e >. Quase toda tag abre (<p>) e fecha (</p>). Toda página tem 3 partes: <html> (a página inteira), <head> (informações de bastidor, tipo o título da aba) e <body> (o que aparece na tela).",
      sintaxe: "<html>\n  <head>\n    <title>Título da aba</title>\n  </head>\n  <body>\n    Conteúdo aqui\n  </body>\n</html>",
      exemplo:
        "<html>\n  <head>\n    <title>Minha primeira página</title>\n  </head>\n  <body>\n    Olá, mundo de 2010!\n  </body>\n</html>",
      exercicio: {
        enunciado:
          "Digite a estrutura básica: <html> com um <head> contendo um <title> (com texto) e um <body> com qualquer texto dentro.",
        inicial: "",
        checagens: [
          { descricao: "Tem <html> abrindo e fechando", teste: (c) => /<html[^>]*>[\s\S]*<\/html>/i.test(c) },
          { descricao: "Tem <head> abrindo e fechando", teste: (c) => /<head>[\s\S]*<\/head>/i.test(c) },
          { descricao: "Tem um <title> com texto dentro", teste: (c) => /<title>\s*\S[^<]*<\/title>/i.test(c) },
          { descricao: "Tem <body> com texto dentro", teste: (c) => /<body[^>]*>\s*[^<\s][^<]*[\s\S]*<\/body>/i.test(c) },
        ],
      },
      erroComum:
        "Esquecer de fechar uma tag (ex: abrir <body> e não fechar com </body>). O navegador tenta adivinhar, mas a página pode ficar toda bagunçada. o_O",
    },
    {
      id: "1.2",
      titulo: "Parágrafos <p>",
      oQueE:
        "O <p> é um parágrafo de texto, igual a um parágrafo de caderno. Cada <p> começa numa linha nova e deixa um respiro entre um e outro.",
      sintaxe: "<p>Seu texto aqui</p>",
      exemplo: "<p>Bem-vindo à Padaria do Zé.</p>\n<p>Aqui o pão sai quentinho todo dia!</p>",
      exercicio: {
        enunciado: "Escreva 2 parágrafos falando sobre você ou sobre o seu dia.",
        inicial: "",
        checagens: [
          { descricao: "Tem um <p> com texto", teste: (c) => /<p>\s*\S[^<]*<\/p>/i.test(c) },
          {
            descricao: "Tem 2 parágrafos (cada um abrindo e fechando)",
            teste: (c) => (c.match(/<p>[^<]*\S[^<]*<\/p>/gi) ?? []).length >= 2,
          },
        ],
      },
      erroComum:
        "Apertar Enter no meio do texto e achar que isso cria outro parágrafo. No HTML, quem separa parágrafos é a tag <p>, não o Enter.",
    },
    {
      id: "1.3",
      titulo: "Títulos <h1> a <h6>",
      oQueE:
        "O <h1> é a manchete da página, tipo o título gigante de um jornal. Depois vêm o <h2>, <h3>... até <h6>, cada vez menores, como subtítulos. Use um <h1> só por página.",
      sintaxe: "<h1>Seu título</h1>\n<h2>Um subtítulo</h2>",
      exemplo: "<h1>Padaria do Zé</h1>\n<h2>Nossos pães</h2>\n<h3>Feitos na hora</h3>",
      exercicio: {
        enunciado: "Escreva um <h1> com o nome do seu bairro e, embaixo, um <h2> com qualquer subtítulo.",
        inicial: "",
        checagens: [
          { descricao: "Tem um <h1> com texto, fechado com </h1>", teste: (c) => /<h1>\s*\S[^<]*<\/h1>/i.test(c) },
          { descricao: "Tem um <h2> com texto, fechado com </h2>", teste: (c) => /<h2>\s*\S[^<]*<\/h2>/i.test(c) },
        ],
      },
      erroComum:
        "Esquecer de fechar com </h1> e a página inteira virar título gigante. XD",
    },
    {
      id: "1.4",
      titulo: "Links <a href>",
      oQueE:
        "O <a> cria um link, igual um atalho que leva pra outra página. O endereço de destino vai no atributo href (um atributo é uma informação extra dentro da tag de abertura).",
      sintaxe: '<a href="https://endereco.com">Texto do link</a>',
      exemplo: '<p>Visite o <a href="https://exemplo.com">site da padaria</a>!</p>',
      exercicio: {
        enunciado: 'Crie um link com o texto "Meu site" apontando para qualquer endereço (ex: https://exemplo.com).',
        inicial: "",
        checagens: [
          {
            descricao: 'Tem <a href="..."> com um endereço entre aspas',
            teste: (c) => /<a\s+href=["'][^"']+["'][^>]*>/i.test(c),
          },
          { descricao: "O link tem um texto e fecha com </a>", teste: (c) => /<a\s[^>]*>\s*\S[^<]*<\/a>/i.test(c) },
        ],
      },
      erroComum:
        'Esquecer as aspas no href, ou escrever href = sem o endereço certo. Sem aspas, o navegador se perde. O certo é href="endereço".',
    },
    {
      id: "1.5",
      titulo: "Imagens <img>",
      oQueE:
        "O <img> coloca uma imagem na página, como um quadro na parede. Ele não tem texto dentro, por isso não precisa de tag de fechamento. O src diz onde está o arquivo e o alt é uma descrição curta (aparece se a imagem falhar e ajuda quem usa leitor de tela).",
      sintaxe: '<img src="foto.jpg" alt="Descrição da foto">',
      exemplo:
        '<img src="data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%27120%27 height=%2780%27><rect width=%27120%27 height=%2780%27 fill=%27%23e8b04b%27/><text x=%2710%27 y=%2745%27 font-size=%2718%27>Pão!</text></svg>" alt="Desenho de um pão">',
      exercicio: {
        enunciado:
          'Coloque uma imagem com src="padaria.jpg" e um alt descrevendo ela. (A imagem não existe de verdade aqui, então o navegador vai mostrar o texto do alt no lugar. Isso é normal!)',
        inicial: "",
        checagens: [
          { descricao: "Tem uma tag <img> com src entre aspas", teste: (c) => /<img\s[^>]*src=["'][^"']+["']/i.test(c) },
          { descricao: "Tem um alt com texto", teste: (c) => /<img\s[^>]*alt=["'][^"']+["']/i.test(c) },
        ],
      },
      erroComum:
        "Errar o nome do arquivo no src (maiúscula, extensão errada) e a imagem não aparecer. Vira aquele ícone quebradinho. :(",
    },
    {
      id: "1.6",
      titulo: "Listas <ul>, <ol> e <li>",
      oQueE:
        "Lista é como lista de compras. <ul> faz uma lista com bolinhas e <ol> uma lista numerada. Cada item fica dentro de um <li>, e os <li> ficam dentro do <ul> ou do <ol>.",
      sintaxe: "<ul>\n  <li>Item 1</li>\n  <li>Item 2</li>\n</ul>",
      exemplo: "<h3>Pães do dia</h3>\n<ul>\n  <li>Pão francês</li>\n  <li>Pão de queijo</li>\n  <li>Sonho</li>\n</ul>",
      exercicio: {
        enunciado: "Monte uma lista com bolinhas (<ul>) com 3 frutas que você gosta.",
        inicial: "",
        checagens: [
          { descricao: "Tem <ul> abrindo e fechando", teste: (c) => /<ul>[\s\S]*<\/ul>/i.test(c) },
          {
            descricao: "Tem 3 itens <li> com texto",
            teste: (c) => (c.match(/<li>[^<]*\S[^<]*<\/li>/gi) ?? []).length >= 3,
          },
          {
            descricao: "Os <li> estão dentro do <ul>",
            teste: (c) => /<ul>[\s\S]*<li>[\s\S]*<\/li>[\s\S]*<\/ul>/i.test(c),
          },
        ],
      },
      erroComum:
        "Colocar <li> solto, fora de um <ul> ou <ol>. O <li> precisa de uma lista pra morar. :P",
    },
    {
      id: "1.7",
      titulo: "Divs e organização",
      oQueE:
        "A <div> é uma caixa invisível usada pra agrupar coisas, igual uma gaveta que organiza o que está dentro. Sozinha ela não muda nada na tela, mas depois, com CSS, vai ser com ela que a gente dá estilo para blocos inteiros.",
      sintaxe: "<div>\n  ...tudo que quiser agrupar...\n</div>",
      exemplo: "<div>\n  <h2>Promoção</h2>\n  <p>Leve 10 pães e pague 9!</p>\n</div>",
      exercicio: {
        enunciado: "Crie uma <div> que guarde dentro dela um <h1> e um <p> (com texto).",
        inicial: "",
        checagens: [
          { descricao: "Tem <div> abrindo e fechando", teste: (c) => /<div[^>]*>[\s\S]*<\/div>/i.test(c) },
          { descricao: "Tem um <h1> com texto dentro da div", teste: (c) => /<div[^>]*>[\s\S]*<h1>\s*\S[^<]*<\/h1>[\s\S]*<\/div>/i.test(c) },
          { descricao: "Tem um <p> com texto dentro da div", teste: (c) => /<div[^>]*>[\s\S]*<p>\s*\S[^<]*<\/p>[\s\S]*<\/div>/i.test(c) },
        ],
      },
      erroComum:
        "Fechar a <div> no lugar errado (ou esquecer de fechar) e as coisas saírem da caixa. Dica: sempre que abrir uma tag, já escreva o fechamento.",
    },
  ],
};
