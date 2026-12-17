"use client";

import { usePersonagem } from "@/lib/personagem";
import Boneco from "./Boneco";
import styles from "./Avatar.module.css";

// Miniatura redonda do personagem do jogador (só a cabeça), tipo a foto de usuário do Windows 7.
// Lê o visual direto do store, então muda sozinha quando o jogador personaliza.
// Usado na Escola e (no próximo passo) no menu Iniciar.
export default function Avatar({ tamanho = 28 }: { tamanho?: number }) {
  const p = usePersonagem();

  return (
    <span className={styles.avatar} style={{ width: tamanho, height: tamanho }}>
      {/* viewBox recortado na cabeça: o mesmo Boneco, só olhando pra um pedaço do desenho */}
      <Boneco {...p} viewBox="48 4 104 104" />
    </span>
  );
}
