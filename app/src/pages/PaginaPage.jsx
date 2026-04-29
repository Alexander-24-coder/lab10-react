import { useParams, Link, Outlet } from "react-router";
import docs from "../data/docs.json";
import PaginaInexistenta from "./PaginaInexistenta";

export default function PaginaPage() {
  const { sectiune, paginaId } = useParams();

  const pagina = docs.find(
    (p) => p.sectiune === sectiune && p.id === paginaId
  );

  if (!pagina) {
    return <PaginaInexistenta />;
  }

  const paginiSectiune = docs.filter((p) => p.sectiune === sectiune);
  const indexCurent = paginiSectiune.findIndex((p) => p.id === paginaId);

  const paginaAnterioara =
    indexCurent > 0 ? paginiSectiune[indexCurent - 1] : null;
  const paginaUrmatoare =
    indexCurent < paginiSectiune.length - 1
      ? paginiSectiune[indexCurent + 1]
      : null;

  return (
    <div style={{ display: "flex", gap: "2rem" }}>
      <main style={{ flex: 1 }}>
        <h2>{pagina.titlu}</h2>
        <p>{pagina.continut}</p>

        <div style={{ marginTop: "2rem" }}>
          {paginaAnterioara && (
            <Link to={`/docs/${sectiune}/${paginaAnterioara.id}`}>
              ← {paginaAnterioara.titlu}
            </Link>
          )}
          {" | "}
          {paginaUrmatoare && (
            <Link to={`/docs/${sectiune}/${paginaUrmatoare.id}`}>
              {paginaUrmatoare.titlu} →
            </Link>
          )}
        </div>
      </main>

      {}
      <aside style={{ width: "30%" }}>
        <Outlet />
      </aside>
    </div>
  );
}