"use client";

import Icone from "@/components/ui/Icone";
import styles from "./Explorador.module.css";

type Props = {
  tipo: "paginaNaoExiste" | "servidorNaoEncontrado";
  endereco: string;
  aoVoltarAoBuscai: () => void;
};

// Páginas de "deu ruim": o site existe mas essa página não, ou o endereço nem existe.
export default function PaginaErro({ tipo, endereco, aoVoltarAoBuscai }: Props) {
  const soPagina = tipo === "paginaNaoExiste"; // o site existe, só essa página não
  return (
    <div className={styles.erro}>
      <Icone nome="alerta" tamanho={64} />
      <h2 className={styles.erroTitulo}>{soPagina ? "Página não encontrada o_O" : "Servidor não encontrado :("}</h2>
      <p>
        <strong>{endereco}</strong>
      </p>
      <p>
        {soPagina
          ? "O site existe, mas essa página não. Pode ser que o link esteja errado ou que ela tenha mudado de lugar."
          : "Não achei nenhum site com esse endereço. Confere se digitou certinho (ex: www.buscai.com) ou pesquisa no Buscaí."}
      </p>
      <button type="button" className={styles.botaoBusca} onClick={aoVoltarAoBuscai}>
        <Icone nome="casa" tamanho={16} /> Ir pro Buscaí
      </button>
    </div>
  );
}
