// Copia o Monaco (o editor de código) de node_modules para public/monaco.
// Assim o editor é servido pelo PRÓPRIO jogo, sem depender de CDN (funciona offline e na Vercel).
// Roda sozinho depois de "npm install" (script postinstall no package.json).
import { cpSync, existsSync, rmSync } from "node:fs";

const origem = "node_modules/monaco-editor/min/vs";
const destino = "public/monaco/vs";

if (!existsSync(origem)) {
  console.error("monaco-editor não encontrado. Rode: npm install");
  process.exit(1);
}
rmSync(destino, { recursive: true, force: true });
cpSync(origem, destino, { recursive: true });
console.log("Monaco copiado para", destino);
