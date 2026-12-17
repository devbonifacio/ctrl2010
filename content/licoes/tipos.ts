// Formato de uma lição da Escola.exe (segue a seção 8 do GDD).
// O conteúdo vive em arquivos de dados; os componentes só desenham.

// Uma checagem do exercício: uma descrição legível + um teste que olha o código digitado.
// Os testes são só texto/regex. O código do jogador NUNCA é executado aqui.
export interface Checagem {
  descricao: string;
  teste: (codigo: string) => boolean;
}

export interface Exercicio {
  enunciado: string; // o "Agora você"
  inicial: string; // texto que já vem no editor (pode ser vazio)
  checagens: Checagem[];
}

export interface Licao {
  id: string; // ex: "1.2" (é o que gravamos no save)
  titulo: string;
  oQueE: string; // explicação curta com analogia
  sintaxe: string; // o comando destacado
  exemplo: string; // HTML pronto, com pré-visualização ao vivo
  exercicio: Exercicio;
  erroComum: string;
}

export interface Modulo {
  id: string;
  titulo: string;
  licoes: Licao[];
}
