import { Routes, Route } from "react-router-dom";
import EventoLista from "./pages/evento-lista";
import NovoEvento from "./pages/novo-evento";
import { Link } from "react-router";

function App() {
  return (
    <>
      <header>
        <h1>My app</h1>
        <nav>
          <Link to="/">Eventos</Link>
          <Link to="/novo-evento">Novo Evento</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<EventoLista />} />
          <Route path="/novo-evento" element={<NovoEvento />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
