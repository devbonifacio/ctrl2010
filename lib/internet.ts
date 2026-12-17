// Lógica da "internet" fake: endereços e a busca do Buscaí.
// Nada aqui mexe em tela, só em texto. Isso deixa fácil de testar.
import { INDICE, type PaginaIndexada } from "@/content/internet/indice";

export const HOST_BUSCAI = "www.buscai.com";
export const ENDERECO_INICIAL = HOST_BUSCAI;

// Tira acento e põe em minúscula: "Imagem" e "imagém" viram a mesma palavra na busca.
export function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

// "http://WWW.Buscai.com/" -> "www.buscai.com"
export function limparEndereco(texto: string): string {
  let e = texto.trim().replace(/^https?:\/\//i, "");
  e = e.replace(/\/+$/, "");
  const [host, ...resto] = e.split("/");
  let hostMin = host.toLowerCase();
  if (hostMin === "buscai.com") hostMin = HOST_BUSCAI; // sem o www também vale
  return [hostMin, ...resto].join("/");
}

// O que o jogador digitou na barra é um endereço ou uma pesquisa?
// Com espaço ou sem ponto ("jquery", "como centralizar div") = pesquisa.
export function pareceBusca(texto: string): boolean {
  const t = texto.trim();
  return /\s/.test(t) || !t.includes(".");
}

export function enderecoDeBusca(consulta: string): string {
  return `${HOST_BUSCAI}/busca?q=${encodeURIComponent(consulta.trim())}`;
}

// Separa um endereço em pedaços: host, caminho e parâmetros (?q=...)
export function analisar(endereco: string) {
  const [semParametros, textoParametros = ""] = endereco.split("?");
  const [host, ...partes] = semParametros.split("/");
  return { host, caminho: partes.join("/"), parametros: new URLSearchParams(textoParametros) };
}

// A busca: dá pontos pra cada palavra da pesquisa que aparece nas palavras-chave (2 pts)
// ou no título/resumo (1 pt). Só mostra quem tem pelo menos 1 ponto, do melhor pro pior.
export function buscar(consulta: string): PaginaIndexada[] {
  const termos = normalizar(consulta)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 2);
  if (termos.length === 0) return [];

  return INDICE.map((pagina) => {
    const textoLivre = normalizar(`${pagina.titulo} ${pagina.resumo}`);
    let pontos = 0;
    for (const termo of termos) {
      if (pagina.palavras.some((p) => p === termo)) pontos += 2;
      else if (textoLivre.includes(termo)) pontos += 1;
    }
    return { pagina, pontos };
  })
    .filter((r) => r.pontos > 0)
    .sort((a, b) => b.pontos - a.pontos)
    .map((r) => r.pagina);
}
