import Link from "next/link";
import TelaAviso from "@/components/ui/TelaAviso";

// Qualquer endereço que não existe cai aqui (ex: /bugue-comeu-a-pagina)
export default function NaoEncontrada() {
  return (
    <TelaAviso titulo="Erro 404 :(" texto="Essa página não existe. Acho que o Bugue comeu o link! Bora voltar pro desktop?">
      <Link href="/">Voltar pro Ctrl+2010</Link>
    </TelaAviso>
  );
}
