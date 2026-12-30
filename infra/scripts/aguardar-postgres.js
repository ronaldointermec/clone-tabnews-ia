import { execFileSync } from "node:child_process";

const TEMPO_LIMITE_MS = 30_000;
const limite = Date.now() + TEMPO_LIMITE_MS;

process.stdout.write("Aguardando o Postgres aceitar conexões");

while (true) {
  try {
    // --host localhost força TCP: durante a inicialização o Postgres sobe um
    // servidor temporário só no socket, antes de criar o banco.
    execFileSync(
      "docker",
      ["exec", "postgres-dev", "pg_isready", "--host", "localhost"],
      { stdio: "ignore" },
    );
    break;
  } catch {
    if (Date.now() > limite) {
      console.error(
        `\nO Postgres não ficou pronto em ${TEMPO_LIMITE_MS / 1000}s.`,
      );
      process.exit(1);
    }
    process.stdout.write(".");
    await new Promise((resolver) => setTimeout(resolver, 500));
  }
}

console.log("\nPostgres pronto.");
