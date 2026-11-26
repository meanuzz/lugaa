import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../api.js";

const Wishlist = ({ cart, wishlist, toggleWishlist }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Fetch all products, then keep only the wishlisted ids.
    axios.get(`${API_URL}/product`)
      .then((res) => setProducts(res.data.result.filter((p) => wishlist.includes(p._id))))
      .catch(() => setProducts([]));
  }, [wishlist]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div>
      <Header cartCount={cartCount} wishlistCount={wishlist.length} />
      <main className="container section">
        <h2 className="section-title">Wishlist</h2>
        {products.length === 0 ? (
          <p className="muted">Nothing saved yet. <Link to="/products" className="link-arrow">Browse products →</Link></p>
        ) : (
          <div className="product-grid">
            {products.map((p) => (
              <ProductCard key={p._id} product={p} wishlisted onToggleWishlist={toggleWishlist} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Wishlist;
