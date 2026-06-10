import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromWishlist } from '../redux/wishlistSlice';
import { addToCart } from '../redux/cartSlice';
import { useToast } from '../context/ToastContext';
import ProductCard from '../components/ProductCard';
import '../styles/wishlist.css';

const Wishlist = () => {
  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);
  const dispatch = useDispatch();
  const { showToast } = useToast();

  const handleRemove = (id) => {
    dispatch(removeFromWishlist(id));
    showToast('Removed from wishlist', 'info');
  };

  const handleMoveToCart = (item) => {
    dispatch(addToCart({
      productId: item._id,
      name: item.name,
      price: item.price,
      imageUrl: item.imageUrl,
      qty: 1,
    }));
    dispatch(removeFromWishlist(item._id));
    showToast(`"${item.name}" moved to cart!`, 'success');
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-empty">
        <div className="empty-icon">🤍</div>
        <h2>Your wishlist is empty</h2>
        <p>Save items you love by clicking the heart icon on any product.</p>
        <Link to="/shop" className="btn">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="wishlist-header">
        <h2>My Wishlist</h2>
        <span className="wishlist-count">{wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'}</span>
      </div>
      <div className="product-grid">
        {wishlistItems.map((product) => (
          <div key={product._id} className="wishlist-card-wrapper">
            <ProductCard product={product} />
            <div className="wishlist-actions">
              <button
                className="btn"
                style={{ flex: 1, padding: '10px', fontSize: '0.85rem' }}
                onClick={() => handleMoveToCart(product)}
              >
                Move to Cart
              </button>
              <button
                className="btn-remove-wish"
                onClick={() => handleRemove(product._id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
