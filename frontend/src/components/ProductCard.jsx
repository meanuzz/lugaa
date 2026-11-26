import { Link } from "react-router-dom";

const ProductCard = ({ product, onToggleWishlist, wishlisted }) => (
  <div className="product-card">
    <Link to={`/product/${product._id}`}>
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        {product.isNewArrival && <span className="badge-new">NEW</span>}
        <button
          type="button"
          className={`wishlist-btn ${wishlisted ? "active" : ""}`}
          onClick={(e) => { e.preventDefault(); onToggleWishlist(product._id); }}
          aria-label="Toggle wishlist"
        >
          {wishlisted ? "♥" : "♡"}
        </button>
      </div>
    </Link>
    <div className="product-info">
      <h3>{product.brand}</h3>
      <p>{product.name}</p>
      <div className="price-row">
        <strong>NPR {product.price.toLocaleString()}</strong>
        {product.originalPrice && <s>NPR {product.originalPrice.toLocaleString()}</s>}
        {product.originalPrice && (
          <em>{Math.round((1 - product.price / product.originalPrice) * 100)}% OFF</em>
        )}
      </div>
    </div>
  </div>
);

export default ProductCard;
