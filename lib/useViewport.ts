import { useSyncExternalStore } from "react";

// Tamanho da janela do navegador, que atualiza quando redimensiona.
// useSyncExternalStore é o jeito certo do React de ler uma "fonte externa" (aqui, o window).
// O snapshot é uma string porque o React compara com ===: um objeto novo a cada leitura causaria loop.
function assinar(aviso: () => void) {
  window.addEventListener("resize", aviso);
  return () => window.removeEventListener("resize", aviso);
}

export function useViewport(): { W: number; H: number } {
  const s = useSyncExternalStore(
    assinar,
    () => `${window.innerWidth}x${window.innerHeight}`,
    () => "1280x720", // valor usado no servidor (a cena só aparece no cliente, mas o React exige)
  );
  const [W, H] = s.split("x").map(Number);
  return { W, H };
}
