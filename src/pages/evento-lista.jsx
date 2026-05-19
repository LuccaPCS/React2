import eventosData from "../api/eventos.json";
import { useEffect, useState } from "react";
import NovoEvento from "./novo-evento";

export default function EventoLista() {
  const [eventos, setEventos] = useState([]);

  useEffect(() => {
    setEventos(eventosData);
  }, []);

  function adicionarEvento(novoEvento) {
    setEventos((prevEventos) => [...prevEventos, novoEvento]);
  }

  return (
    <>
      <h1>Eventos Disponíveis</h1>
      <NovoEvento onAdicionar={adicionarEvento} />
      <ul>
        {eventos.map((evento) => (
          <li key={evento.id}>
            <h2>{evento.nome}</h2>
            <p>{evento.descricao}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
