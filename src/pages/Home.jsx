import { Link } from "react-router-dom";
import profileImg from "../assets/profile.jpg";


export default function Home() {
  return (
    <main className="container page-container">
      <div className="row align-items-center g-4">
        <div className="col-lg-7">
          <p
            className="text-uppercase small mb-2"
            style={{ color: "#9ca3af" }}
          >
            ("Hello, world 😇") and Welcome to my Portfolio Website;
          </p>

          <h1 className="hero-title mb-3">
            I build full-stack Web and cloud-backed Applications.
          </h1>

         <div
  className="mb-4 p-3"
  style={{
    background: "rgba(148, 163, 184, 0.06)",
    borderLeft: "3px solid #00ff9a",
    borderRadius: "8px"
  }}
>
  <p
    className="mb-0"
    style={{ color: "#cbd5e1", fontSize: "1.05rem", lineHeight: "1.7" }}
  >
    I'm Sairaj Jadhav, a Computer Science student at Dalhousie University
    passionate about designing and building secure, scalable, and
    user-focused applications. From healthcare dashboards to cloud-backed
    booking systems and data-driven tools, I enjoy turning real problems
    into reliable software.
  </p>
</div>


          <div className="d-flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="btn btn-sm"
              style={{
                backgroundColor: "#00ff9a",
                color: "#020617",
                borderRadius: "999px",
                paddingInline: "1.4rem",
              }}
            >
              View Projects
            </Link>

            <Link
              to="/about"
              className="btn btn-outline-light btn-sm"
              style={{
                borderRadius: "999px",
                paddingInline: "1.4rem",
              }}
            >
              More about me
            </Link>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card card-dark">
            <div className="card-body">
              <p
                className="small text-uppercase mb-2"
                style={{ color: "#9ca3af" }}
              >
                stack summary
              </p>

              <p className="mb-2">
                <span className="badge-tech me-2">JavaScript</span>
                <span className="badge-tech me-2">React</span>
                <span className="badge-tech me-2">Node.js</span>
                <span className="badge-tech me-2">ASP.NET</span>
              </p>

              <p className="mb-2">
                <span className="badge-tech me-2">MySQL</span>
                <span className="badge-tech me-2">AWS EC2 / RDS</span>
                <span className="badge-tech me-2">Firebase</span>
              </p>

              <p className="mb-0" style={{ color: "#9ca3af" }}>
                Recently: cloud-hosted F1 analytics, appointment booking
                platform, email client, Pokémon Explorer, and room booking
                systems.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
