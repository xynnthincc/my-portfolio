import Link from "next/link";

export default function LocaleNotFound() {
  return (
    <div className="not-found">
      <div className="container-shell">
        <span className="not-found-code">404</span>
        <h1 className="page-title" style={{ maxWidth: "10ch" }}>Page not found.</h1>
        <p className="body-lead">The page you’re looking for doesn’t exist or has been moved.</p>
        <Link className="btn-primary" href="/en">Go home</Link>
      </div>
    </div>
  );
}
