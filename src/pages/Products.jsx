import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts } from '../api/mockApi.js';
import ProductCard from '../components/ProductCard.jsx';
import { ProductSkeletonGrid } from '../components/Skeleton.jsx';
import { categories } from '../data/products.js';

export default function Products() {
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState({
    search: params.get('search') || '',
    category: params.get('category') || 'all',
    maxPrice: params.get('maxPrice') || 500,
    minRating: params.get('minRating') || 0,
    sort: params.get('sort') || 'popular',
  });
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const next = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== 'all' && value !== 0 && value !== 'popular') next.set(key, value);
    });
    setParams(next, { replace: true });
  }, [filters, setParams]);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    fetchProducts(filters)
      .then((result) => {
        if (alive) setItems(result);
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [filters]);

  const categoryOptions = useMemo(() => [{ id: 'all', name: 'All categories' }, ...categories], []);

  return (
    <section className="catalog-page">
      <div className="page-heading">
        <p className="eyebrow">Catalog</p>
        <h1>Find your next upgrade</h1>
      </div>

      <div className="catalog-layout">
        <aside className="filter-panel">
          <label>
            Search
            <input
              type="search"
              placeholder="Headphones, shoes..."
              value={filters.search}
              onChange={(event) => setFilters({ ...filters, search: event.target.value })}
            />
          </label>
          <label>
            Category
            <select value={filters.category} onChange={(event) => setFilters({ ...filters, category: event.target.value })}>
              {categoryOptions.map((category) => (
                <option value={category.id} key={category.id}>{category.name}</option>
              ))}
            </select>
          </label>
          <label>
            Max price: ${filters.maxPrice}
            <input
              type="range"
              min="40"
              max="500"
              value={filters.maxPrice}
              onChange={(event) => setFilters({ ...filters, maxPrice: event.target.value })}
            />
          </label>
          <label>
            Rating
            <select value={filters.minRating} onChange={(event) => setFilters({ ...filters, minRating: event.target.value })}>
              <option value="0">Any rating</option>
              <option value="4">4 stars and up</option>
              <option value="4.5">4.5 stars and up</option>
            </select>
          </label>
          <label>
            Sort
            <select value={filters.sort} onChange={(event) => setFilters({ ...filters, sort: event.target.value })}>
              <option value="popular">Popularity</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
        </aside>

        <div className="catalog-results">
          <div className="result-bar">
            <span>{loading ? 'Searching products...' : `${items.length} products found`}</span>
            <button className="secondary small" onClick={() => setFilters({ search: '', category: 'all', maxPrice: 500, minRating: 0, sort: 'popular' })}>
              Reset
            </button>
          </div>
          {loading ? (
            <ProductSkeletonGrid />
          ) : items.length ? (
            <div className="product-grid">
              {items.map((product) => <ProductCard product={product} key={product.id} />)}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No products match those filters.</h2>
              <p>Try a broader search or lower the rating filter.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
