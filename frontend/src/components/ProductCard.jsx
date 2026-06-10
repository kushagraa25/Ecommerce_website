import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { toggleWishlist } from '../redux/wishlistSlice';
import { useToast } from '../context/ToastContext';
import '../styles/product.css';

// Deterministic star rating from product ID
const getRating = (id = '') => {
  const code = id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const base = 3.5 + (code % 15) / 10;
  return Math.min(5, Math.round(base * 10) / 10);
};

const StarRating = ({ rating }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div className="star-row">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={`star ${i <= full ? 'star-full' : i === full + 1 && half ? 'star-half' : 'star-empty'}`}>★</span>
      ))}
      <span className="star-label">{rating.toFixed(1)}</span>
    </div>
  );
};

const ProductCard = ({ product, badge }) => {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);
  const isWishlisted = wishlistItems.some((x) => x._id === product._id);
  const rating = getRating(product._id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch(addToCart({
      productId: product._id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      qty: 1,
    }));
    showToast(`"${product.name}" added to cart!`, 'success');
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    dispatch(toggleWishlist(product));
    showToast(
      isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist ❤️',
      isWishlisted ? 'info' : 'success'
    );
  };

  return (
    <div className="product-card">
      {/* Badges */}
      {badge && <span className="product-badge badge-new">{badge}</span>}
      {product.stock === 0 && <span className="product-badge badge-oos">Out of Stock</span>}

      {/* Wishlist Button */}
      <button
        className={`wishlist-btn ${isWishlisted ? 'wishlisted' : ''}`}
        onClick={handleWishlist}
        aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        {isWishlisted ? '❤️' : '🤍'}
      </button>

      {/* Image */}
      <Link to={`/product/${product._id}`}>
        <div className="product-image-wrap">
          <img src={product.imageUrl} alt={product.name} className="product-image" />
          <div className="product-overlay">
            <span>View Details →</span>
          </div>
        </div>
      </Link>

      {/* Info */}
      <div className="product-info">
        <span className="product-category-badge">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <StarRating rating={rating} />
        <div className="product-footer">
          <p className="price">₹{product.price.toLocaleString('en-IN')}</p>
          <button
            onClick={handleAddToCart}
            className="btn btn-cart"
            disabled={product.stock === 0}
          >
            {product.stock === 0 ? 'Out of Stock' : '+ Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
