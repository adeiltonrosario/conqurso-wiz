// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { readFileSync } from "node:fs";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

/**
 * Identificador da build (`__BUILD_ID__`): o `scripts/build-id.mjs`
 * (prebuild) grava o id do commit em `build-id.json`; o pacote embute
 * esse id e o app compara com o `/build.json` servido para avisar de
 * versão nova (ver `src/lib/versao-app.ts`). Sem o arquivo (ex.:
 * primeiro build sem prebuild), vale "dev" e o aviso fica desligado.
 */
function lerBuildId(): string {
  try {
    const raw = readFileSync(new URL("./build-id.json", import.meta.url), "utf-8");
    const id = (JSON.parse(raw) as { buildId?: unknown }).buildId;
    if (typeof id === "string" && id.trim()) return id;
  } catch {
    /* sem build-id.json: vale "dev" */
  }
  return "dev";
}

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    define: {
      __BUILD_ID__: JSON.stringify(lerBuildId()),
    },
  },
});
