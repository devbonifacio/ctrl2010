import { ANIMACOES } from "@/content/bugue";

// Só o rostinho do Bugue (primeiro frame de "parado"), pra usar em balões e títulos.
// Diferente do BugueSprite: não anima e é redimensionado com suavização (em tamanho pequeno,
// o `pixelated` ficaria estranho).
export default function BugueRosto({ tamanho = 32 }: { tamanho?: number }) {
  const { arquivo, frames } = ANIMACOES.parado;
  return (
    <span
      aria-hidden="true"
      style={{
        display: "inline-block",
        flex: "none",
        width: tamanho,
        height: tamanho,
        backgroundImage: `url(/bugue/${arquivo})`,
        backgroundSize: `${frames * tamanho}px ${tamanho}px`,
        backgroundPosition: "0 0",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
