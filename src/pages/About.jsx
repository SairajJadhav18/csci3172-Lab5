import profileImg from "../assets/profile.jpg";


export default function About() {
  return (
    <main className="container page-container">
      <div className="row g-4">

        
        
        <div className="col-lg-7">
          <h1 className="hero-title mb-3">~/about</h1>
          <div className="col-lg-5">
  <div className="text-center mb-3">
    <img
      src={profileImg}
      alt="Portrait of Sairaj Jadhav"
      className="profile-img img-fluid"
      style={{ maxWidth: "260px" }}
    />
  </div>
</div>

          <p className="hero-subtitle mb-4">
            I’m a Computer Science student who enjoys building systems that are
            secure, functional, and intuitive. I focus on clean architecture,
            reliable cloud deployments, and building features users actually
            need.
          </p>

          
          <section className="mb-4">
            <h2 className="h5 mb-2">Education</h2>

            <p className="mb-1">
              <strong>Bachelor of Computer Science</strong>, Dalhousie University
            </p>
            <p className="small mb-0" style={{ color: "#9ca3af" }}>
              Coursework: Web Development, Server-Side Scripting, Database
              Systems, Cloud Computing, Cybersecurity, Data Structures.
            </p>
          </section>

           
          <section className="mb-4">
            <h2 className="h5 mb-2">Experience</h2>

            <p className="mb-1">
              <strong>Junior Web Developer — Nova Scotia Health Authority</strong>
            </p>
            <p className="small mb-2" style={{ color: "#9ca3af" }}>
              React · JavaScript · C# · MySQL · Express.js · Agile
            </p>

            <ul className="small">
              <li>
                Developed a secure Geriatric Drug Information website improving
                accessibility for patients and healthcare providers.
              </li>
              <li>
                Integrated REST APIs for authentication, feedback, and
                role-based access.
              </li>
              <li>
                Optimized backend MySQL queries, improving dashboard
                performance and user engagement.
              </li>
            </ul>
          </section>

          
          <section>
            <h2 className="h5 mb-2">Career Goals</h2>

            <p className="small">
              I enjoy designing APIs, creating intuitive front-end interfaces,
              and deploying cloud-ready systems. I’m motivated by solving real
              user problems through reliable engineering, and I’m especially
              interested in full-stack and cloud-focused roles where quality,
              performance, and maintainability matter.
            </p>
          </section>
        </div>

         
        <div className="col-lg-5">
          <div className="card card-dark mb-3">
            <div className="card-body">
              <h2
                className="h6 text-uppercase mb-3"
                style={{ color: "#9ca3af" }}
              >
                core skills
                <div className="d-flex flex-wrap gap-2 mt-3">
                    <span className="badge bg-secondary">React</span>
                    <span className="badge bg-secondary">Node.js</span>
                    <span className="badge bg-secondary">AWS</span>
                    <span className="badge bg-secondary">MySQL</span>
                    <span className="badge bg-secondary">Firebase</span>
                </div>
              </h2>

              <p className="small mb-1">
                <strong>Languages:</strong> JavaScript, HTML/CSS, PHP, C#, SQL,
                Python
              </p>

              <p className="small mb-1">
                <strong>Frontend:</strong> React, Bootstrap, Tailwind, responsive
                UI design
              </p>

              <p className="small mb-1">
                <strong>Backend:</strong> Node.js, Express.js, ASP.NET Core MVC,
                REST APIs, MySQL
              </p>

              <p className="small mb-0">
                <strong>Cloud & Tools:</strong> AWS EC2, Git, GitHub, Vercel,
                Netlify, Postman, Agile practices
              </p>
            </div>
          </div>

          <div className="card card-dark">
            <div className="card-body">
              <h2
                className="h6 text-uppercase mb-3"
                style={{ color: "#9ca3af" }}
              >
                how I work
              </h2>

              <p className="small mb-2">
                I like breaking problems into smaller pieces, validating
                solutions early, and iterating with feedback. Clear
                communication, documentation, and readable code are just as
                important to me as shipping features.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
