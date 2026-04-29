import { Link } from 'react-router-dom';
import { useApp } from '../state/AppContext.jsx';

export default function ProductCard({ product }) {
  const { state, dispatch } = useApp();
  const wished = state.wishlist.includes(product.id);

  return (
    <article className="product-card">
      <Link className="product-media" to={`/products/${product.id}`}>
        <img loading="lazy" src={product.image} alt={product.name} />
        <span className="badge">{product.badge}</span>
      </Link>
      <div className="product-info">
        <div>
          <p className="eyebrow">{product.category}</p>
          <Link className="product-title" to={`/products/${product.id}`}>
            {product.name}
          </Link>
        </div>
        <div className="rating-row">
          <span>★ {product.rating}</span>
          <span>{product.reviews} reviews</span>
        </div>
        <div className="price-row">
          <strong>${product.price}</strong>
          <span>${product.oldPrice}</span>
        </div>
        <div className="card-actions">
          <button className="primary small" onClick={() => dispatch({ type: 'ADD_TO_CART', payload: product })}>
            Add
          </button>
          <button className={`icon-button ${wished ? 'active' : ''}`} onClick={() => dispatch({ type: 'TOGGLE_WISHLIST', payload: product })} aria-label="Toggle wishlist">
            ♥
          </button>
        </div>
      </div>
    </article>
  );
}
