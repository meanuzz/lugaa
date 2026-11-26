import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import API_URL from "../api.js";

const ProductDetail = ({ cart, addToCart, wishlist, toggleWishlist }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`${API_URL}/product/${id}`)
      .then((res) => setProduct(res.data.result))
      .catch(() => toast.error("Could not load product"));
  }, [id]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (!product) return <p className="center section">Loading…</p>;

  return (
    <div>
      <Header cartCount={cartCount} wishlistCount={wishlist.length} />
      <main className="container detail">
        <img className="detail-image" src={product.image} alt={product.name} />
        <div className="detail-info">
          <span className="eyebrow">{product.category} / {product.subCategory}</span>
          <h1>{product.brand}</h1>
          <h2>{product.name}</h2>
          <div className="price-row big">
            <strong>NPR {product.price.toLocaleString()}</strong>
            {product.originalPrice && <s>NPR {product.originalPrice.toLocaleString()}</s>}
          </div>
          <p className="muted">{product.description}</p>
          <p className="muted">In stock: {product.quantity}</p>
          <div className="detail-actions">
            <button className="btn btn-primary"
              onClick={() => { addToCart(product); toast.success("Added to bag"); }}>
              Add to Bag
            </button>
            <button className="btn btn-outline" onClick={() => toggleWishlist(product._id)}>
              {wishlist.includes(product._id) ? "♥ In Wishlist" : "♡ Add to Wishlist"}
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetail;
