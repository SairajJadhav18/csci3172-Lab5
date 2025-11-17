export default function Footer() {
  return (
    <footer className="custom-footer mt-auto py-3">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
         
        <span className="small">
          © {new Date().getFullYear()} Sairaj Jadhav
        </span>

         
        <div className="d-flex gap-2">
          <a
            href="mailto:sairaj.jadhav@dal.ca"
            className="btn btn-sm btn-outline-light footer-btn"
          >
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/sairaj-jadhav-bb5776243"
            target="_blank"
            rel="noreferrer"
            className="btn btn-sm btn-outline-light footer-btn"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
