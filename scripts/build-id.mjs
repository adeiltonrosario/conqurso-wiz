/**
 * Gera o identificador da build (scripts/build-id.mjs).
 *
 * Roda antes de cada build (`prebuild` no package.json) e grava o MESMO
 * id em dois lugares:
 * - `build-id.json` (raiz, gitignorado): o `vite.config.ts` lê daqui e
 *   grava o id dentro do pacote (`__BUILD_ID__`).
 * - `public/build.json` (gitignorado, copiado para o `dist`): o app
 *   busca este arquivo sem cache e compara com o id embutido — quando
 *   diferem, mostra "Nova versão disponível — recarregar".
 *
 * O id é o hash curto do commit, quando há git; sem git (ex.: pacote
 * sem repositório), vale a data/hora da build. Nos dois casos, cada
 * build nova tem um id diferente do pacote que já está no aparelho.
 */
import { execSync } from "node:child_process";
import { writeFileSync } from "node:fs";

function calcularBuildId() {
  try {
    const hash = execSync("git rev-parse --short HEAD", {
      encoding: "utf-8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (hash) return hash;
  } catch {
    /* sem git: vale a data da build */
  }
  return new Date().toISOString();
}

const buildId = calcularBuildId();
const conteudo = `${JSON.stringify({ buildId }, null, 2)}\n`;
writeFileSync(new URL("../build-id.json", import.meta.url), conteudo);
writeFileSync(new URL("../public/build.json", import.meta.url), conteudo);
console.log(`build id: ${buildId}`);
