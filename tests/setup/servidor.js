import { spawn } from "node:child_process";

const PORTA = process.env.PORTA_TESTES ?? "3100";
const URL_BASE = `http://localhost:${PORTA}`;
const TEMPO_LIMITE_MS = 30_000;

let servidor;

async function aguardarServidor() {
  const limite = Date.now() + TEMPO_LIMITE_MS;

  while (Date.now() < limite) {
    if (servidor.exitCode !== null) {
      throw new Error(
        `O servidor encerrou antes de ficar pronto (código ${servidor.exitCode}).`,
      );
    }

    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${TEMPO_LIMITE_MS / 1000}s.`);
}

function desligarServidor() {
  if (!servidor || servidor.exitCode !== null) return;

  // O servidor roda em um grupo de processos próprio; o sinal negativo
  // encerra o grupo inteiro, incluindo processos filhos do Next.js.
  try {
    process.kill(-servidor.pid, "SIGTERM");
  } catch {
    // O processo já terminou.
  }
}

export default async function subirServidor({ provide }) {
  // O `next start` só carrega .env.production; os testes usam o banco local,
  // então as credenciais de .env.development são passadas explicitamente.
  process.loadEnvFile(".env.development");

  servidor = spawn("node_modules/.bin/next", ["start", "--port", PORTA], {
    detached: true,
    env: process.env,
    stdio: "ignore",
  });

  try {
    await aguardarServidor();
  } catch (erro) {
    desligarServidor();
    throw erro;
  }

  provide("urlBase", URL_BASE);

  return desligarServidor;
}
