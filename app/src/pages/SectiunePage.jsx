import { useParams, Link } from "react-router";
import docs from "../data/docs.json";

export default function SectiunePage() {
  const { sectiune } = useParams();
  const pagini = docs.filter((p) => p.sectiune === sectiune);

  return (
    <div>
      <h2>Sectiunea: {sectiune}</h2>
      <ul>
        {pagini.map((p) => (
          <li key={p.id}>
            <Link to={`/docs/${sectiune}/${p.id}`}>{p.titlu}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}