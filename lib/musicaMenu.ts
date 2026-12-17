// Música do menu em loop, tocada com a Web Audio API.
//
// Por que NÃO usar <audio loop>? Ele reinicia o arquivo "de fora": entre o fim e o começo
// sobra um buraquinho de silêncio. Aqui a gente decodifica o áudio inteiro pra memória
// (AudioBuffer) e o AudioBufferSourceNode com loop=true emenda as amostras direto,
// no relógio do áudio, sem espaço nenhum.

import { useConfig } from "./config";
import { contextoAudio } from "./sons";

// Tenta o .ogg primeiro; se o navegador não decodificar (Safari antigo), cai no .mp3
const ARQUIVOS = ["/audio/menu-musica-loop.ogg", "/audio/menu-musica-loop.mp3"];
const FADE_IN = 2; // segundos
const FADE_OUT = 1;
const VOLUME_MAXIMO = 0.7; // a música nunca passa disso, pra não cobrir os efeitos sonoros

let buffer: AudioBuffer | null = null;
let carregando: Promise<void> | null = null;
let ganho: GainNode | null = null; // "botão de volume" só da música
let fonte: AudioBufferSourceNode | null = null;
let parando = false;
let timerParar: ReturnType<typeof setTimeout> | null = null;
let desejada = false; // o menu QUER música agora? (evita tocar atrasado se já saiu do menu)
let inscrito = false;
let volumeAtual = 0.7; // 0..1, já considerando o mudo

// Converte o volume (0..1) no ganho real. Ao quadrado: o ouvido percebe volume em curva.
function ganhoAlvo() {
  return volumeAtual * volumeAtual * VOLUME_MAXIMO;
}

// Muda o volume da música (0..1) na hora, com uma rampinha curta pra não estalar
export function setVolumeMusica(v: number) {
  volumeAtual = Math.min(Math.max(v, 0), 1);
  const ctx = contextoAudio();
  if (!ctx || !ganho || parando) return;
  const t = ctx.currentTime;
  ganho.gain.cancelScheduledValues(t);
  ganho.gain.setValueAtTime(ganho.gain.value, t);
  ganho.gain.linearRampToValueAtTime(ganhoAlvo(), t + 0.1);
}

// Começa a baixar e decodificar. Chamado no clique do boot, pra música estar pronta quando o menu abrir.
export function prepararMusicaMenu() {
  const ctx = contextoAudio();
  if (!ctx || buffer || carregando) return;

  carregando = (async () => {
    for (const url of ARQUIVOS) {
      try {
        const resposta = await fetch(url);
        const dados = await resposta.arrayBuffer(); // decodeAudioData "consome" os dados: cada tentativa baixa de novo
        buffer = await ctx.decodeAudioData(dados);
        return;
      } catch {
        // formato não suportado: tenta o próximo arquivo
      }
    }
  })();
}

export async function tocarMusicaMenu() {
  const ctx = contextoAudio();
  if (!ctx) return; // áudio ainda não liberado (sem clique do jogador)
  desejada = true;

  // Mudo e volume vêm do store e valem também pra música. Assina só uma vez.
  if (!inscrito) {
    inscrito = true;
    const sincronizar = () => {
      const { volume, mudo } = useConfig.getState();
      setVolumeMusica(mudo ? 0 : volume);
    };
    useConfig.subscribe(sincronizar);
    sincronizar();
  }

  // Estava no meio do fade-out? Cancela e sobe de novo (acontece quando o React remonta o menu)
  if (fonte && parando && ganho) {
    if (timerParar) clearTimeout(timerParar);
    parando = false;
    const t = ctx.currentTime;
    ganho.gain.cancelScheduledValues(t);
    ganho.gain.setValueAtTime(ganho.gain.value, t);
    ganho.gain.linearRampToValueAtTime(ganhoAlvo(), t + FADE_IN);
    return;
  }
  if (fonte) return; // já está tocando

  prepararMusicaMenu();
  await carregando;
  if (!buffer || !desejada || fonte) return; // falhou ao carregar, ou o jogador já saiu do menu

  if (ctx.state === "suspended") void ctx.resume();
  if (!ganho) {
    ganho = ctx.createGain();
    ganho.connect(ctx.destination);
  }

  const nova = ctx.createBufferSource();
  nova.buffer = buffer;
  nova.loop = true; // <- o segredo do loop sem buraco
  nova.connect(ganho);
  nova.start();
  fonte = nova;

  // Fade-in de 2s: sai do silêncio até o volume escolhido
  const t = ctx.currentTime;
  ganho.gain.cancelScheduledValues(t);
  ganho.gain.setValueAtTime(0.0001, t);
  ganho.gain.linearRampToValueAtTime(Math.max(ganhoAlvo(), 0.0001), t + FADE_IN);
}

// Fade-out de 1s e depois para de vez
export function pararMusicaMenu() {
  desejada = false;
  const ctx = contextoAudio();
  if (!ctx || !fonte || !ganho || parando) return;

  parando = true;
  const t = ctx.currentTime;
  ganho.gain.cancelScheduledValues(t);
  ganho.gain.setValueAtTime(ganho.gain.value, t);
  ganho.gain.linearRampToValueAtTime(0.0001, t + FADE_OUT);

  const parar = fonte;
  timerParar = setTimeout(() => {
    parar.stop();
    parar.disconnect();
    if (fonte === parar) fonte = null;
    parando = false;
  }, FADE_OUT * 1000 + 50);
}
