import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { categories, products } from '../data/products.js';

export default function Home() {
  const featured = products.filter((product) => product.popularity > 85).slice(0, 4);

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Curated tech, style, and essentials</p>
          <h1>Shop sharp products with a checkout that feels instant.</h1>
          <p>
            E-SHOP blends a polished storefront, live catalog tools, wishlist saves, simulated auth,
            and order tracking in one responsive React experience.
          </p>
          <div className="hero-actions">
            <Link className="primary" to="/products">
              Shop products
            </Link>
            <Link className="secondary" to="/products?sort=popular">
              Explore deals
            </Link>
          </div>
          <div className="hero-stats">
            <span><strong>12</strong> curated products</span>
            <span><strong>4.7</strong> average rating</span>
            <span><strong>24h</strong> mock dispatch</span>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85" alt="" />
          <div className="hero-deal">
            <span>Flash pick</span>
            <strong>Auralux Headphones</strong>
            <em>$249</em>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Featured</p>
            <h2>Popular right now</h2>
          </div>
          <Link to="/products">View all</Link>
        </div>
        <div className="product-grid">
          {featured.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Categories</p>
            <h2>Browse by lifestyle</h2>
          </div>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link className="category-card" to={`/products?category=${category.id}`} key={category.id}>
              <img loading="lazy" src={category.image} alt={category.name} />
              <span>{category.name}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
