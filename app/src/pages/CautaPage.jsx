import { useSearchParams, Link } from "react-router-dom";
import docs from "../data/docs.json";

export default function CautaPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") || "";
  const sectiune = searchParams.get("sectiune");
  const tags = searchParams.getAll("tag");

  const rezultate = docs.filter(p =>
    p.titlu.toLowerCase().includes(q.toLowerCase()) &&
    (!sectiune || p.sectiune === sectiune) &&
    (tags.length === 0 || tags.every(t => p.tags.includes(t)))
  );

  return (
    <div>
      <input
        value={q}
        onChange={e => setSearchParams({ q: e.target.value })}
        placeholder="Caută..."
      />
      <button onClick={() => setSearchParams({})}>Reseteaza filtrele</button>
      <ul>
        {rezultate.map(r => (
          <li key={r.id}>
            <Link to={`/docs/${r.sectiune}/${r.id}`}>{r.titlu}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}