import { afterEach, describe, expect, it, vi } from "vitest";
import { BUILD_ID, buscarVersaoServida, ehVersaoDiferente, haVersaoNova } from "./versao-app";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("versao-app — aviso de versão nova (09/12/2026)", () => {
  it("ehVersaoDiferente: só difere quando as duas existem e são diferentes", () => {
    expect(ehVersaoDiferente("abc123", "abc123")).toBe(false);
    expect(ehVersaoDiferente("def456", "abc123")).toBe(true);
    expect(ehVersaoDiferente(null, "abc123")).toBe(false);
    expect(ehVersaoDiferente(undefined, "abc123")).toBe(false);
    expect(ehVersaoDiferente("", "abc123")).toBe(false);
    expect(ehVersaoDiferente("def456", "")).toBe(false);
    // Sem id embutido ("dev"), o aviso fica desligado.
    expect(ehVersaoDiferente("def456", "dev")).toBe(false);
  });

  it("buscarVersaoServida lê /build.json sem cache; sem ele ou sem rede, é null", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({
        ok: true,
        json: async () => ({ buildId: "abc123" }),
      })) as unknown as typeof fetch,
    );
    expect(await buscarVersaoServida()).toBe("abc123");
    expect(fetch).toHaveBeenCalledWith("/build.json", { cache: "no-store" });

    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({ ok: false, json: async () => ({}) })) as unknown as typeof fetch,
    );
    expect(await buscarVersaoServida()).toBeNull();

    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        throw new Error("sem rede");
      }) as unknown as typeof fetch,
    );
    expect(await buscarVersaoServida()).toBeNull();
  });

  it("haVersaoNova é true só quando a servida difere da embutida", async () => {
    // Mesma versão servida = sem aviso.
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({
        ok: true,
        json: async () => ({ buildId: BUILD_ID }),
      })) as unknown as typeof fetch,
    );
    expect(await haVersaoNova()).toBe(false);

    // Versão diferente servida = aviso.
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({
        ok: true,
        json: async () => ({ buildId: `${BUILD_ID}-nova` }),
      })) as unknown as typeof fetch,
    );
    expect(await haVersaoNova()).toBe(true);

    // Sem build.json = sem aviso.
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({ ok: false, json: async () => ({}) })) as unknown as typeof fetch,
    );
    expect(await haVersaoNova()).toBe(false);
  });
});
