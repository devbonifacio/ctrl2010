// Textos do menu inicial (Manual e Créditos). Ficam aqui, separados dos componentes.

export const MANUAL: { titulo: string; texto: string }[] = [
  { titulo: "A ideia", texto: "Você está no computador de um programador em 2010. Aprenda cada comando, aplique em missões de clientes e pesquise tudo, como se fazia na época." },
  { titulo: "Abrindo programas", texto: "Dê duplo clique num ícone do desktop. As janelas podem ser arrastadas, minimizadas, maximizadas e fechadas." },
  { titulo: "Escola.exe", texto: "Aqui você aprende. Cada lição explica o comando, mostra um exemplo e pede um mini exercício. Nos exercícios, digita-se: colar é bloqueado." },
  { titulo: "Correio e BugStudio", texto: "Os clientes mandam missões pelo Correio. Você resolve no BugStudio 2010, digitando o código de verdade." },
  { titulo: "Bugue", texto: "O Bugue é o seu parceiro. Ele dá dicas em 3 níveis, mas nunca entrega a resposta inteira." },
  { titulo: "Ajustes", texto: "No Painel de Controle (ou em Opções, aqui no menu) você troca o tema e o volume." },
];

export const CREDITOS: { titulo: string; texto: string }[] = [
  { titulo: "Criação e design", texto: "Bonifácio Jr. (BoniDev)" },
  { titulo: "Feito com", texto: "Next.js, React, TypeScript e Zustand" },
  { titulo: "Sons", texto: "Originais, gerados com a Web Audio API" },
  { titulo: "Aviso", texto: "JanelaOS 7, Buscaí e companhia são paródias originais. Nenhuma marca real foi usada." },
];
