import { NavLink } from "react-router-dom";


export default function Header() {
  return (
    <header>
      <nav
  className="navbar navbar-expand-lg navbar-dark terminal-navbar"
  role="navigation"
  aria-label="Main Navigation"
>

        <div className="container">
          
          <div className="d-flex align-items-center">
            <div className="terminal-dots d-none d-md-flex">
              <span className="terminal-dot red"></span>
              <span className="terminal-dot yellow"></span>
              <span className="terminal-dot green"></span>
            </div>

            <NavLink className="navbar-brand" to="/">
              Sairaj.Jadhav
            </NavLink>
          </div>

           
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <NavLink end className="nav-link" to="/">
                  🏠home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/about">
                  ℹ️About
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/projects">
                  📽️Projects
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
