import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import '../styles/product.css';
import '../styles/shop.css';

const CATEGORIES = ['Electronics', 'Fashion', 'Home & Living', 'Sports', 'Beauty', 'Books'];

const SORT_OPTIONS = [
  { label: 'Default',          value: 'default' },
  { label: 'Price: Low → High', value: 'price_asc' },
  { label: 'Price: High → Low', value: 'price_desc' },
  { label: 'Best Rating',       value: 'rating' },
  { label: 'Newest',            value: 'newest' },
];

const SkeletonGrid = () => (
  <div className="product-grid">
    {[1,2,3,4,5,6].map(i => <div key={i} className="skeleton-card" style={{ height: 360 }} />)}
  </div>
);

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allProducts, setAllProducts]   = useState([]);
  const [loading, setLoading]           = useState(true);
  const [search, setSearch]             = useState('');
  const [selectedCats, setSelectedCats] = useState(() => {
    const c = searchParams.get('category');
    return c ? [c] : [];
  });
  const [inStockOnly, setInStockOnly]   = useState(false);
  const [priceMax, setPriceMax]         = useState(100000);
  const [sort, setSort]                 = useState('default');
  const [view, setView]                 = useState('grid'); // 'grid' | 'list'

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res  = await fetch('/api/products');
        const data = await res.json();
        setAllProducts(Array.isArray(data) ? data : []);
        if (Array.isArray(data) && data.length > 0) {
          const maxP = Math.max(...data.map(p => p.price));
          setPriceMax(maxP);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Sync category from URL
  useEffect(() => {
    const c = searchParams.get('category');
    if (c) setSelectedCats([c]);
  }, [searchParams]);

  const toggleCategory = useCallback((cat) => {
    setSelectedCats(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  }, []);

  const clearFilters = () => {
    setSelectedCats([]);
    setSearch('');
    setInStockOnly(false);
    setPriceMax(Math.max(...allProducts.map(p => p.price)));
    setSort('default');
    setSearchParams({});
  };

  // Filter + Sort pipeline
  let filtered = allProducts.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                        p.category.toLowerCase().includes(search.toLowerCase());
    const matchCat    = selectedCats.length === 0 || selectedCats.includes(p.category);
    const matchStock  = !inStockOnly || p.stock > 0;
    const matchPrice  = p.price <= priceMax;
    return matchSearch && matchCat && matchStock && matchPrice;
  });

  filtered = [...filtered].sort((a, b) => {
    if (sort === 'price_asc')  return a.price - b.price;
    if (sort === 'price_desc') return b.price - a.price;
    if (sort === 'rating')     return (b.ratings || 0) - (a.ratings || 0);
    if (sort === 'newest')     return new Date(b.createdAt) - new Date(a.createdAt);
    return 0;
  });

  const maxPrice = allProducts.length ? Math.max(...allProducts.map(p => p.price)) : 100000;

  return (
    <div className="shop-page">

      {/* ── Top Bar ───────────────────────────────────────────────────── */}
      <div className="shop-topbar">
        <div className="shop-topbar-left">
          <h1 className="shop-heading">All Products</h1>
          {!loading && (
            <span className="result-count">
              {filtered.length} {filtered.length === 1 ? 'result' : 'results'}
            </span>
          )}
        </div>
        <div className="shop-topbar-right">
          <input
            type="text"
            placeholder="🔍 Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="shop-search"
          />
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="sort-select"
          >
            {SORT_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <div className="view-toggle">
            <button
              className={`view-btn ${view === 'grid' ? 'active' : ''}`}
              onClick={() => setView('grid')}
              title="Grid view"
            >⊞</button>
            <button
              className={`view-btn ${view === 'list' ? 'active' : ''}`}
              onClick={() => setView('list')}
              title="List view"
            >☰</button>
          </div>
        </div>
      </div>

      <div className="shop-layout">
        {/* ── Sidebar ────────────────────────────────────────────────── */}
        <aside className="filter-sidebar">
          <div className="filter-header">
            <h3>Filters</h3>
            <button onClick={clearFilters} className="clear-filters">Clear all</button>
          </div>

          {/* Category Filter */}
          <div className="filter-group">
            <h4>Category</h4>
            {CATEGORIES.map(cat => (
              <label key={cat} className="filter-checkbox">
                <input
                  type="checkbox"
                  checked={selectedCats.includes(cat)}
                  onChange={() => toggleCategory(cat)}
                />
                <span>{cat}</span>
                <span className="cat-count">
                  ({allProducts.filter(p => p.category === cat).length})
                </span>
              </label>
            ))}
          </div>

          {/* Price Range */}
          <div className="filter-group">
            <h4>Max Price</h4>
            <div className="price-display">
              <span>₹0</span>
              <span className="price-val">₹{priceMax.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min={0}
              max={maxPrice}
              value={priceMax}
              step={100}
              onChange={e => setPriceMax(Number(e.target.value))}
              className="price-slider"
            />
          </div>

          {/* In Stock Toggle */}
          <div className="filter-group">
            <label className="toggle-label">
              <span>In Stock Only</span>
              <div
                className={`toggle ${inStockOnly ? 'on' : ''}`}
                onClick={() => setInStockOnly(v => !v)}
              >
                <div className="toggle-thumb" />
              </div>
            </label>
          </div>

          {/* Active Filter Chips */}
          {selectedCats.length > 0 && (
            <div className="active-filters">
              {selectedCats.map(c => (
                <span key={c} className="filter-chip">
                  {c}
                  <button onClick={() => toggleCategory(c)}>×</button>
                </span>
              ))}
            </div>
          )}
        </aside>

        {/* ── Product Area ────────────────────────────────────────────── */}
        <main className="shop-main">
          {loading ? (
            <SkeletonGrid />
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>No products found</h3>
              <p>Try adjusting your filters or search term.</p>
              <button className="btn" onClick={clearFilters}>Clear Filters</button>
            </div>
          ) : (
            <div className={view === 'list' ? 'product-list-view' : 'product-grid'}>
              {filtered.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Shop;
