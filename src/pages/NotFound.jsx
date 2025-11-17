import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="container page-container text-center">
      <p
        className="text-uppercase small mb-2"
        style={{ color: "#9ca3af" }}
      >
        error: 404
      </p>

      <h1 className="hero-title mb-3">
        This route to this location does not exist.
      </h1>

      <p className="hero-subtitle mb-4">
        The path you are trying to to access is still under Development.
      </p>

      <Link
        to="/"
        className="btn btn-sm"
        style={{
          backgroundColor: "#00ff9a",
          color: "#020617",
          borderRadius: "999px",
          paddingInline: "1.4rem",
        }}
      >
        cd ~/home
      </Link>
    </main>
  );
}
