import { Link } from "react-router";

export default function Home() {
  return (
    <div>
      <h1>Tutorial de Bucataire </h1>
      <p>Alege o sectiune sau foloseste cautarea globala.</p>
      <Link to="/docs">Intra in documentatie</Link>
    </div>
  );
}