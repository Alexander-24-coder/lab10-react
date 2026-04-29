import { Link } from "react-router";

export default function NotFound({ context }) {
  return (
    <div>
      <h2>Pagina nu a fost gasita</h2>
      <p>Verifica adresa URL sau navigheaza din nou.</p>
      <Link to={context === "docs" ? "/docs" : "/"}>Inapoi</Link>
    </div>
  );
}