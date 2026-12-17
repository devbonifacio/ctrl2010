// Executa o código do jogador DENTRO de um iframe com sandbox="allow-scripts".
//
// Problema: com esse sandbox o iframe é "isolado" (origem opaca): a página principal NÃO consegue
// ler o DOM dele. E é de propósito, é isso que protege o jogo do código do jogador.
//
// Solução: a gente injeta no iframe um "espião" escrito por nós (HARNESS). Ele:
//   1. captura console.log/warn/error e erros de execução e manda pra cá via postMessage;
//   2. quando a página termina de carregar, manda de volta o HTML final (já com as mudanças do JS).
// Aqui a gente lê esse HTML com DOMParser (que NÃO executa scripts) e roda os testes dos objetivos.
// Resultado: nunca usamos eval, e o código do jogador nunca encosta na página principal.

export type NivelLog = "log" | "info" | "warn" | "error" | "alert";

export type MensagemDoIframe =
  | { token: string; tipo: "log"; nivel: NivelLog; texto: string }
  | { token: string; tipo: "erro"; texto: string; linha?: number }
  | { token: string; tipo: "pronto"; html: string };

// Script do espião. É uma string (e não uma função) porque vai pra dentro do srcdoc do iframe.
const HARNESS = `(function(){
var T="__TOKEN__";
function enviar(o){o.token=T;parent.postMessage(o,"*");}
function fmt(a){return Array.prototype.map.call(a,function(x){if(typeof x==="string")return x;try{return JSON.stringify(x)}catch(e){return String(x)}}).join(" ");}
["log","info","warn","error"].forEach(function(n){var o=console[n];console[n]=function(){enviar({tipo:"log",nivel:n,texto:fmt(arguments)});o.apply(console,arguments);};});
window.alert=function(){enviar({tipo:"log",nivel:"alert",texto:fmt(arguments)});};
window.onerror=function(m,s,l){enviar({tipo:"erro",texto:String(m),linha:l});return true;};
window.addEventListener("unhandledrejection",function(e){enviar({tipo:"erro",texto:String(e.reason)});});
window.addEventListener("load",function(){setTimeout(function(){
var c=document.documentElement.cloneNode(true);
Array.prototype.forEach.call(c.querySelectorAll("script[data-harness]"),function(s){s.remove();});
enviar({tipo:"pronto",html:"<!doctype html>"+c.outerHTML});
},150);});
})();`;

// Monta o documento que vai no iframe: espião primeiro, depois o código do jogador.
// O espião fica na linha 1, então o código do jogador começa na linha 2 (ver LINHAS_EXTRAS).
export const LINHAS_EXTRAS = 1;

export function montarSrcDoc(codigo: string, token: string): string {
  // Tira as quebras de linha do espião: ele precisa ocupar UMA linha só,
  // senão o número da linha dos erros do jogador sai errado.
  const espiao = HARNESS.replace(/\n/g, "").replace("__TOKEN__", token);
  return `<script data-harness>${espiao}</script>\n${codigo}`;
}

// Transforma o HTML que voltou do iframe num Document inerte, só pra gente inspecionar
export function lerDocumento(html: string): Document {
  return new DOMParser().parseFromString(html, "text/html");
}

// Tempo máximo esperando o iframe responder (protege contra "while(true)" do jogador)
export const TEMPO_LIMITE_MS = 4000;
