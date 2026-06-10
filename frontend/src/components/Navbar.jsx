import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useSelector } from 'react-redux';
import '../styles/navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const cartItems     = useSelector((state) => state.cart.cartItems);
  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);
  const navigate      = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setMenuOpen(false);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="navbar">
        {/* Brand */}
        <div className="navbar-brand">
          <Link to="/" onClick={closeMenu}>
            <img
              src="/ShopNestLogo.png"
              alt="ShopNest"
              style={{ height: '36px', width: '36px', borderRadius: '8px', objectFit: 'cover', filter: 'drop-shadow(0 2px 8px rgba(249,115,22,0.35))' }}
            />
            ShopNest
          </Link>
        </div>

        {/* Desktop Nav */}
        <ul className="navbar-links">
          <li><Link to="/shop">Shop</Link></li>

          {/* Cart */}
          <li>
            <Link to="/cart" className="nav-icon-link">
              🛒
              {cartItems.length > 0 && (
                <span className="nav-badge">{cartItems.length}</span>
              )}
            </Link>
          </li>

          {/* Wishlist */}
          <li>
            <Link to="/wishlist" className="nav-icon-link">
              🤍
              {wishlistItems.length > 0 && (
                <span className="nav-badge nav-badge-wish">{wishlistItems.length}</span>
              )}
            </Link>
          </li>

          {user ? (
            <>
              <li><Link to="/profile">Hi, {user.name.split(' ')[0]}</Link></li>
              {user.role === 'admin' && <li><Link to="/admin">Admin</Link></li>}
              <li>
                <button onClick={handleLogout} className="btn-logout">Logout</button>
              </li>
            </>
          ) : (
            <li><Link to="/login" className="btn" style={{ padding: '9px 20px', fontSize: '14px' }}>Login</Link></li>
          )}
        </ul>

        {/* Hamburger */}
        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="mobile-overlay" onClick={closeMenu}>
          <div className="mobile-drawer" onClick={e => e.stopPropagation()}>
            <div className="drawer-brand">ShopNest</div>
            <ul className="drawer-links">
              <li><Link to="/"        onClick={closeMenu}>Home</Link></li>
              <li><Link to="/shop"    onClick={closeMenu}>Shop</Link></li>
              <li><Link to="/cart"    onClick={closeMenu}>Cart ({cartItems.length})</Link></li>
              <li><Link to="/wishlist" onClick={closeMenu}>Wishlist ({wishlistItems.length})</Link></li>
              {user ? (
                <>
                  <li><Link to="/profile" onClick={closeMenu}>My Profile</Link></li>
                  {user.role === 'admin' && <li><Link to="/admin" onClick={closeMenu}>Admin</Link></li>}
                  <li><button onClick={handleLogout} className="btn-logout">Logout</button></li>
                </>
              ) : (
                <>
                  <li><Link to="/login"    onClick={closeMenu}>Login</Link></li>
                  <li><Link to="/register" onClick={closeMenu}>Register</Link></li>
                </>
              )}
            </ul>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
