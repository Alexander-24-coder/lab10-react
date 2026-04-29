import { Outlet, Link, useNavigate } from "react-router";
import React from "react";

export default function Root() {
  const navigate = useNavigate();

  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "k") {
        e.preventDefault();
        navigate("/cauta");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [navigate]);

  return (
    <div>
      <header style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
        <nav style={{ display: "flex", gap: "1rem" }}>
          <Link to="/">Acasa</Link>
          <Link to="/despre">Despre</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/docs">Documentatie</Link>
          <Link to="/cauta">Cautare</Link>
          <Link to="/istoric">Istoric</Link>
        </nav>
      </header>
      <main style={{ padding: "1rem" }}>
        <Outlet />
      </main>
      <footer style={{ padding: "1rem", borderTop: "1px solid #ccc" }}>
         2026 - Lab10 React Router
      </footer>
    </div>
  );
}