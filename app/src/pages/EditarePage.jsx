import { useNavigate } from "react-router";

export default function EditarePage() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Editare pagina</h2>
      <text placeholder="Editeaza continutul aici..." rows={6} cols={50}></text>
      <div style={{ marginTop: "1rem" }}>
        <button onClick={() => navigate(-1)}>Anuleaza</button>
        <button onClick={() => navigate("/docs")}>Salveaza</button>
      </div>
    </div>
  );
}