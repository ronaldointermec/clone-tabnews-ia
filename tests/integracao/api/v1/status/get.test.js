import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e os dados do banco", async () => {
    const resposta = await fetch(`${urlBase}/api/v1/status`);

    expect(resposta.status).toBe(200);

    const corpo = await resposta.json();

    const atualizadoEm = new Date(corpo.atualizado_em).toISOString();
    expect(corpo.atualizado_em).toBe(atualizadoEm);

    const bancoDeDados = corpo.dependencias.banco_de_dados;
    expect(bancoDeDados.versao).toBe("19.0");
    expect(bancoDeDados.max_conexoes).toBe(100);
    expect(bancoDeDados.conexoes_abertas).toBe(1);
  });
});

describe("GET /api/v1/status com cabeçalho Accept", () => {
  test("responde quando o cliente pede JSON", async () => {
    await fetch(`${urlBase}/api/v1/status`, {
      headers: { Accept: "application/json" },
    });
  });
});
