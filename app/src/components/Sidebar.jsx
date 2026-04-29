import { NavLink } from "react-router";
import docs from "../data/docs.json";

export default function Sidebar() {
  const sectiuni = [...new Set(docs.map(p => p.sectiune))];

  return (
    <aside style={{ width: "250px", borderRight: "1px solid #ccc", padding: "1rem" }}>
      <h3>Secțiuni</h3>
      {sectiuni.map(sec => (
        <div key={sec} style={{ marginBottom: "1rem" }}>
          <NavLink to={`/docs/${sec}`} end>
            {({ isActive }) => (
              <span>{isActive ? "✓ " : ""}{sec}</span>
            )}
          </NavLink>
          <ul style={{ marginLeft: "1rem" }}>
            {docs.filter(p => p.sectiune === sec).map(p => (
              <li key={p.id}>
                <NavLink to={`/docs/${sec}/${p.id}`}>
                  {({ isActive }) => (
                    <span>{isActive ? "✓ " : ""}{p.titlu}</span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </aside>
  );
}