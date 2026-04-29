import { Link } from "react-router";

export default function PaginaInexistenta() {
  return (
    <div>
      <h2>Pagina nu exista</h2>
      <p>Verifica sectiunea sau titlul paginii.</p>
      <Link to="/docs">Inapoi la documentatie</Link>
    </div>
  );
}