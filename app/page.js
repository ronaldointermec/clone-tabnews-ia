const nomes = ["Ronaldo", "Bruna", "Miguel", "Lorena", "Macarena"];

export default function Home() {
  return (
    <ul>
      {nomes.map((nome) => (
        <li key={nome}>{nome}</li>
      ))}
    </ul>
  );
}
