import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { fetchProduct } from '../api/mockApi.js';
import ProductCard from '../components/ProductCard.jsx';
import PageLoader from '../components/PageLoader.jsx';
import { products } from '../data/products.js';
import { useApp } from '../state/AppContext.jsx';
import { currency } from '../utils/format.js';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProduct(id).then(setProduct).catch((err) => setError(err.message));
  }, [id]);

  if (error) return <div className="empty-state"><h1>{error}</h1><Link className="primary" to="/products">Back to catalog</Link></div>;
  if (!product) return <PageLoader />;

  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);
  const wished = state.wishlist.includes(product.id);

  return (
    <section className="details-page">
      <div className="details-grid">
        <div className="zoom-panel">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="details-copy">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <div className="rating-row large"><span>★ {product.rating}</span><span>{product.reviews} reviews</span></div>
          <p>{product.description}</p>
          <div className="details-price">
            <strong>{currency(product.price)}</strong>
            <span>{currency(product.oldPrice)}</span>
          </div>
          <div className="stock-line">{product.stock} units available</div>
          <div className="details-actions">
            <button className="primary" onClick={() => dispatch({ type: 'ADD_TO_CART', payload: product })}>Add to cart</button>
            <button
              className="secondary"
              onClick={() => {
                dispatch({ type: 'ADD_TO_CART', payload: product });
                navigate('/checkout');
              }}
            >
              Buy now
            </button>
            <button className={`icon-button ${wished ? 'active' : ''}`} onClick={() => dispatch({ type: 'TOGGLE_WISHLIST', payload: product })}>♥</button>
          </div>
          <div className="review-box">
            <strong>Customer review</strong>
            <p>"Premium feel, fast shipping simulation, and the product details made checkout easy."</p>
          </div>
        </div>
      </div>

      <section className="section-block">
        <div className="section-heading"><div><p className="eyebrow">Related</p><h2>Pairs well with this</h2></div></div>
        <div className="product-grid">{related.map((item) => <ProductCard product={item} key={item.id} />)}</div>
      </section>
    </section>
  );
}
