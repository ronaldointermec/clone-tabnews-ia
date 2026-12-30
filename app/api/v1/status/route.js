import database from "infra/database.js";

export async function GET() {
  const atualizadoEm = new Date().toISOString();

  const resultadoVersao = await database.query("SHOW server_version_num;");
  const resultadoMaxConexoes = await database.query("SHOW max_connections;");
  const resultadoConexoesAbertas = await database.query({
    text: "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = $1;",
    values: [process.env.POSTGRES_DB],
  });

  return Response.json({
    atualizado_em: atualizadoEm,
    dependencias: {
      banco_de_dados: {
        versao: resultadoVersao.rows[0].server_version_num,
        max_conexoes: Number(resultadoMaxConexoes.rows[0].max_connections),
        conexoes_abertas: resultadoConexoesAbertas.rows[0].total,
      },
    },
  });
}
