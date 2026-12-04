import { describe, expect, it } from "vitest";
import { conversaMuseDisponivel } from "./muse";

describe("conversaMuseDisponivel", () => {
  it("não está disponível enquanto o endereço está vazio", () => {
    expect(conversaMuseDisponivel("")).toBe(false);
    expect(conversaMuseDisponivel("   ")).toBe(false);
  });

  it("está disponível quando o endereço foi preenchido", () => {
    expect(conversaMuseDisponivel("https://exemplo.com/conversa")).toBe(true);
  });
});
