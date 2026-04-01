import { Link } from "react-router";

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Page not found</h2>
      <p>The page you were looking for doesn’t exist.</p>
      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default NotFound;
