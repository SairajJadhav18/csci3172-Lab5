export default function Projects() {
  return (
    <main className="container page-container">
      <h1 className="hero-title mb-3">~/projects</h1>

      <p className="hero-subtitle mb-4">
        A collection of full-stack, cloud, and data-driven projects I’ve built
        using React, Node.js, ASP.NET, Python, MySQL, AWS, and modern APIs.
      </p>

      <div className="row g-4">
        {/* Email Web App */}
        <div className="col-md-6">
          <div className="card card-dark h-100">
            <div className="card-body">
              <h2 className="card-title h5 mb-2">
                Email Web App — Full-Stack Client
              </h2>
              <p className="small mb-2" style={{ color: "#9ca3af" }}>
                Node.js · Express.js · MySQL · Bootstrap
              </p>
              <p className="small">
                Developed a full-stack email client with secure authentication,
                inbox/sent/compose features, and real-time polling for new
                emails. Designed a modular backend (routes, controllers, models)
                and built a responsive UI with Bootstrap.
              </p>
            </div>
          </div>
        </div>

        {/* Pokémon Explorer */}
        <div className="col-md-6">
          <div className="card card-dark h-100">
            <div className="card-body">
              <h2 className="card-title h5 mb-2">Pokémon Explorer — Web App</h2>
              <p className="small mb-2" style={{ color: "#9ca3af" }}>
                HTML · CSS · JavaScript · Bootstrap · PokéAPI
              </p>
              <p className="small">
                Built a browser-based Pokémon indexing tool using the PokéAPI.
                Added search, filters, detail modals, and persistent favorites
                via localStorage. Focused on smooth API usage and responsiveness
                across devices.
              </p>
            </div>
          </div>
        </div>

        {/* Room Booking System */}
        <div className="col-md-6">
          <div className="card card-dark h-100">
            <div className="card-body">
              <h2 className="card-title h5 mb-2">
                Room Booking System — Web Application
              </h2>
              <p className="small mb-2" style={{ color: "#9ca3af" }}>
                PHP · JSON · Bootstrap · Sessions
              </p>
              <p className="small">
                Created a PHP-based room booking app with JSON storage, session
                management, a dynamic image carousel, and a clean booking flow.
                Designed fully responsive UI with accessibility in mind.
              </p>
            </div>
          </div>
        </div>

        {/* Formula One Database System */}
        <div className="col-md-6">
          <div className="card card-dark h-100">
            <div className="card-body">
              <h2 className="card-title h5 mb-2">
                Formula One Database Management System
              </h2>
              <p className="small mb-2" style={{ color: "#9ca3af" }}>
                Python · MySQL · AWS (EC2 / RDS)
              </p>
              <p className="small">
                Designed a relational database for teams, drivers, and races;
                automated data ingestion from Kaggle; wrote SQL procedures for
                analytics; and deployed the full system on AWS for secure,
                scalable access.
              </p>
            </div>
          </div>
        </div>

        {/* Cloud Appointment Booking */}
        <div className="col-md-6">
          <div className="card card-dark h-100">
            <div className="card-body">
              <h2 className="card-title h5 mb-2">
                Cloud-Based Appointment Booking System
              </h2>
              <p className="small mb-2" style={{ color: "#9ca3af" }}>
                Node.js · Express · AWS EC2 · Aurora MySQL · VPC
              </p>
              <p className="small">
                Architected a cloud-native booking system supporting
                authentication, CRUD APIs, role-based access, and real-time
                confirmations. Deployed infrastructure using EC2, Aurora MySQL,
                IAM, and VPC for security and reliability.
              </p>
            </div>
          </div>
        </div>

        {/* List-Tracker ASP.NET App */}
        <div className="col-md-6">
          <div className="card card-dark h-100">
            <div className="card-body">
              <h2 className="card-title h5 mb-2">
                List-Tracker — Productivity Web App
              </h2>
              <p className="small mb-2" style={{ color: "#9ca3af" }}>
                ASP.NET Core MVC · C# · MySQL
              </p>
              <p className="small">
                Built a task management app with MVC architecture, model binding,
                stateful task tracking, and user-focused workflow features.
                Designed with responsive UI principles for smooth multi-device
                use.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
