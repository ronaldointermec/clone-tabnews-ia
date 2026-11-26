import Confete from "./confete";

// A página é pré-renderizada e regenerada em segundo plano (ISR) no máximo
// a cada 60 segundos, evitando uma chamada à API do TabNews a cada acesso.
export const revalidate = 60;

const URL_TABNEWS = "https://www.tabnews.com.br";

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      `${URL_TABNEWS}/api/v1/contents?page=1&per_page=1&strategy=new`,
      {
        next: { revalidate },
        // Evita que uma API lenta segure a renderização indefinidamente.
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!resposta.ok) return null;

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await buscarTotalDeConteudos();

  return (
    <main className="em-construcao">
      <Confete />

      <h1>🚧 Em Construção 🚧</h1>

      <p className="frase">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdo
        com valor concreto.
      </p>

      <p className="total">
        {total !== null ? (
          <>
            <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos
            publicados no TabNews
          </>
        ) : (
          "Não foi possível carregar o total de conteúdos publicados no TabNews."
        )}
      </p>

      <a href={URL_TABNEWS} target="_blank" rel="noopener noreferrer">
        Acesse o TabNews oficial
      </a>
    </main>
  );
}
