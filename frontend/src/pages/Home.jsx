import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import '../styles/home.css';

const CATEGORIES = [
  { name: 'Electronics', icon: '⚡', color: '#3b82f6', bg: 'rgba(59,130,246,0.12)' },
  { name: 'Fashion',     icon: '👗', color: '#ec4899', bg: 'rgba(236,72,153,0.12)' },
  { name: 'Home & Living', icon: '🏡', color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
  { name: 'Sports',     icon: '🏋️', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  { name: 'Beauty',     icon: '✨', color: '#a855f7', bg: 'rgba(168,85,247,0.12)' },
  { name: 'Books',      icon: '📚', color: '#f97316', bg: 'rgba(249,115,22,0.12)' },
];

const TESTIMONIALS = [
  { name: 'Priya S.', location: 'Mumbai', text: 'Absolutely love the quality! My order arrived in 2 days and the packaging was stunning. ShopNest has become my go-to for everything.', rating: 5, avatar: 'P' },
  { name: 'Arjun M.', location: 'Bangalore', text: 'The Wireless Headphones I bought are incredible — top-notch sound at a fraction of the retail price. 10/10 would recommend!', rating: 5, avatar: 'A' },
  { name: 'Aarav K.', location: 'Delhi', text: 'Customer service is outstanding. Had a minor issue with my order and it was resolved same day. Genuinely impressed.', rating: 5, avatar: 'A' },
];

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        if (Array.isArray(data)) {
          setFeatured(data.slice(0, 4));
          setNewArrivals([...data].reverse().slice(0, 4));
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="home-page">

      {/* ── Hero Section ─────────────────────────────────────────────── */}
      <section className="hero-section">
        <div className="hero-text">
          <div className="hero-badge">🛍️ New Season Collection</div>
          <h1 className="hero-title">
            Shop Smarter,<br />
            <span className="hero-accent">Live Better.</span>
          </h1>
          <p className="hero-subtitle">
            Discover thousands of premium products across Electronics, Fashion,
            Home Living, Sports, Beauty and more — all in one place.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn hero-btn-primary">
              Shop Now →
            </Link>
            <Link to="/shop?category=Electronics" className="hero-btn-ghost">
              Browse Electronics
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat"><strong>10K+</strong><span>Products</span></div>
            <div className="stat-divider" />
            <div className="stat"><strong>50K+</strong><span>Customers</span></div>
            <div className="stat-divider" />
            <div className="stat"><strong>4.9★</strong><span>Rating</span></div>
          </div>
        </div>
        <div className="hero-image-side">
          <div className="hero-image-wrapper">
            <div className="hero-glow" />
            <img
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900"
              alt="Shopping collection"
              className="hero-img"
            />
            <div className="hero-floating-card card-1">
              <span>🎉</span> New arrivals daily
            </div>
            <div className="hero-floating-card card-2">
              <span>🚀</span> Fast delivery
            </div>
          </div>
        </div>
      </section>

      {/* ── Category Showcase ─────────────────────────────────────────── */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Shop by Category</h2>
          <Link to="/shop" className="section-link">View all →</Link>
        </div>
        <div className="category-grid">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              className="category-card"
              style={{ '--cat-color': cat.color, '--cat-bg': cat.bg }}
              onClick={() => navigate(`/shop?category=${encodeURIComponent(cat.name)}`)}
            >
              <span className="category-icon">{cat.icon}</span>
              <span className="category-name">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── Promo Banner ──────────────────────────────────────────────── */}
      <section className="promo-banner">
        <div className="promo-content">
          <span className="promo-tag">Limited Offer</span>
          <p className="promo-text">
            🎁 <strong>Free Shipping</strong> on all orders above ₹499 &nbsp;|&nbsp;
            🔄 <strong>Easy 7-Day Returns</strong> &nbsp;|&nbsp;
            🔒 <strong>100% Secure Payments</strong>
          </p>
        </div>
      </section>

      {/* ── Featured Products ─────────────────────────────────────────── */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Featured Products</h2>
          <Link to="/shop" className="section-link">See all →</Link>
        </div>
        {loading ? (
          <div className="skeleton-grid">
            {[1,2,3,4].map(i => <div key={i} className="skeleton-card" />)}
          </div>
        ) : (
          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* ── New Arrivals ──────────────────────────────────────────────── */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">New Arrivals</h2>
          <Link to="/shop" className="section-link">View all →</Link>
        </div>
        {loading ? (
          <div className="skeleton-grid">
            {[1,2,3,4].map(i => <div key={i} className="skeleton-card" />)}
          </div>
        ) : (
          <div className="product-grid">
            {newArrivals.map((product) => (
              <ProductCard key={product._id} product={product} badge="New" />
            ))}
          </div>
        )}
      </section>

      {/* ── Testimonials ──────────────────────────────────────────────── */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">What Our Customers Say</h2>
        </div>
        <div className="testimonial-grid">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="testimonial-stars">{'★'.repeat(t.rating)}</div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.avatar}</div>
                <div>
                  <p className="testimonial-name">{t.name}</p>
                  <p className="testimonial-location">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;
