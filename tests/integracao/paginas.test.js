import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /", () => {
  test("retorna 200 e mostra a página em construção", async () => {
    const resposta = await fetch(`${urlBase}/`);

    expect(resposta.status).toBe(200);
    // Olha só o <h1>: o <title> da página também diz "Em Construção".
    const html = await resposta.text();
    const titulo = html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1];
    expect(titulo).toContain("Em Construção");
  });
});

describe("GET em um endereço que não existe", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/endereco-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
