import { Link } from "react-router";

export default function StartPage() {
  return (
    <div>
      <h1>Tutorial de Bucatarie Lab10</h1>
      <p>Alege o sectiune  sau foloseste cautarea globala.</p>
      <Link to="/docs">Intra in culinarie!</Link>
    </div>
  );
}