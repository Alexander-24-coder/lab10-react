import { Link, useLocation } from "react-router";

export default function Breadcrumb() {
  const { pathname } = useLocation();
  const parts = pathname.split("/").filter(Boolean);

  return (
    <nav style={{ marginBottom: "1rem" }}>
      {parts.map((part, idx) => {
        const url = "/" + parts.slice(0, idx + 1).join("/");
        return (
          <span key={url}>
            <Link to={url}>{part}</Link>
            {idx < parts.length - 1 && " / "}
          </span>
        );
      })}
    </nav>
  );
}