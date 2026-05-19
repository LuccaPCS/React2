import { useState } from "react";

export default function NovoEvento({ onAdicionar }) {
  const [nomeEvento, setNomeEvento] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const novoEvento = {
      id: Date.now(),
      nome: nomeEvento,
      descricao: "",
    };
    onAdicionar(novoEvento);
  }

  return (
    <>
      <h2>Novo Evento</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nome do Evento"
          value={nomeEvento}
          onChange={(event) => setNomeEvento(event.target.value)}
        />
        <button type="submit">Adicionar Evento</button>
      </form>
    </>
  );
}
