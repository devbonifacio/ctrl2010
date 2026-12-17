import { ANIMACOES, LISTA_ANIMACOES } from "@/content/bugue";

// Por que pré-carregar? Se a imagem da animação só começa a baixar na HORA em que o Bugue vai
// usar, durante o download ele fica invisível (ou "pisca") na troca de animação.
// Aqui a gente baixa as 9 folhas logo no boot: quando o desktop abre, tudo já está no cache.
const guardadas: HTMLImageElement[] = []; // guardar a referência evita o navegador "esquecer" a imagem
let feito = false;

export function precarregarBugue() {
  if (feito || typeof window === "undefined") return;
  feito = true;
  for (const nome of LISTA_ANIMACOES) {
    const img = new Image();
    img.src = `/bugue/${ANIMACOES[nome].arquivo}`;
    void img.decode?.().catch(() => {}); // decodifica em segundo plano (se o navegador suportar)
    guardadas.push(img);
  }
}
