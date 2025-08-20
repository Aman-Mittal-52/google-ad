import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="card">
      <h2>404</h2>
      <p>Page not found.</p>
      <Link className="btn" to="/">Go Home</Link>
    </div>
  );
}
