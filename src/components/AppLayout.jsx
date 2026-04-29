import { Link, NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../state/AppContext.jsx';

export default function AppLayout({ children }) {
  const { state, dispatch, cartCount } = useApp();
  const location = useLocation();

  const navClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="brand" to="/" aria-label="E-SHOP home">
          <span className="brand-mark">E</span>
          <span>E-SHOP</span>
        </Link>
        <nav className="site-nav" aria-label="Primary navigation">
          <NavLink className={navClass} to="/">
            Home
          </NavLink>
          <NavLink className={navClass} to="/products">
            Products
          </NavLink>
          <NavLink className={navClass} to="/orders">
            Orders
          </NavLink>
        </nav>
        <div className="header-actions">
          <button className="icon-button" onClick={() => dispatch({ type: 'TOGGLE_THEME' })} aria-label="Toggle theme">
            {state.theme === 'dark' ? '☀' : '☾'}
          </button>
          <Link className="cart-link" to="/cart" aria-label={`Cart with ${cartCount} items`}>
            🛒 <span>{cartCount}</span>
          </Link>
          {state.user ? (
            <button className="text-button" onClick={() => dispatch({ type: 'LOGOUT' })}>
              Logout
            </button>
          ) : (
            <Link className="text-button" to="/login" state={{ from: location.pathname }}>
              Login
            </Link>
          )}
        </div>
      </header>

      <main className="page-transition">{children}</main>

      <footer className="site-footer">
        <div>
          <strong>E-SHOP</strong>
          <p>Premium products, fast checkout, and a responsive shopping experience.</p>
        </div>
        <div className="footer-links">
          <Link to="/products">Catalog</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/orders">Orders</Link>
        </div>
      </footer>

      {state.toast && <div className="toast" role="status">{state.toast}</div>}
    </div>
  );
}
