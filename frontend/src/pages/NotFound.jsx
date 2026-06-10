import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div style={{
    textAlign: 'center',
    padding: '100px 20px',
    maxWidth: '600px',
    margin: '0 auto'
  }}>
    <div style={{ fontSize: '6rem', marginBottom: '24px' }}>404</div>
    <h1 style={{
      fontSize: '2.5rem',
      fontWeight: '800',
      background: 'linear-gradient(to right, #ffffff, #a1a1aa)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      marginBottom: '16px'
    }}>
      Page Not Found
    </h1>
    <p style={{ color: '#71717a', fontSize: '1.1rem', marginBottom: '36px', lineHeight: '1.7' }}>
      Looks like this page wandered off. Let's get you back to the good stuff.
    </p>
    <Link to="/" className="btn" style={{ marginRight: '12px' }}>Go Home</Link>
    <Link to="/shop" className="btn" style={{ background: '#27272a', boxShadow: 'none' }}>Browse Shop</Link>
  </div>
);

export default NotFound;
