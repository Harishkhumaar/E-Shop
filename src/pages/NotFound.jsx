import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="empty-state">
      <p className="eyebrow">404</p>
      <h1>Page not found.</h1>
      <p>The page you requested does not exist in E-SHOP.</p>
      <Link className="primary" to="/">Return home</Link>
    </section>
  );
}
