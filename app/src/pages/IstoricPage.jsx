import { Link } from "react-router";
import { useEffect, useState } from "react";

export default function IstoricPage() {
  const [istoric, setIstoric] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("istoric") || "[]");
    setIstoric(data);
  }, []);

  const clearHistory = () => {
    localStorage.removeItem("istoric");
    setIstoric([]);
  };

  return (
    <div>
      <h2>Istoric vizite</h2>
      {istoric.length === 0 ? (
        <p>Nu exista vizite salvate.</p>
      ) : (
        <ul>
          {istoric.map((path, idx) => (
            <li key={idx}>
              <Link to={path}>{path}</Link>
            </li>
          ))}
        </ul>
      )}
      <button onClick={clearHistory}>Sterge istoric</button>
    </div>
  );
}