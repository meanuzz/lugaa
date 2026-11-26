import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import ProductCard from "../components/ProductCard.jsx";
import API_URL from "../api.js";

const BRANDS = ["Phase Zero", "Huba Nepal", "UFO Nepal", "KTM CTY"];
const CATEGORIES = ["Men", "Women", "Kids"];

const Home = ({ cart, wishlist, toggleWishlist }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API_URL}/product`)
      .then((res) => setProducts(res.data.result))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div>
      <Header cartCount={cartCount} wishlistCount={wishlist.length} />

      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <span className="eyebrow">Nepal's Premium Fashion Destination</span>
          <h1>Style that speaks<br />for itself.</h1>
          <p>Discover the latest trends from top Nepalese and international brands.</p>
          <Link to="/products" className="btn btn-light">Shop Now →</Link>
        </div>
      </section>

      {/* Brand strip */}
      <section className="brand-strip">
        <div className="container">
          <p className="section-label">Trusted by Premium Brands</p>
          <div className="brand-list">
            {BRANDS.map((brand) => <span key={brand}>{brand}</span>)}
          </div>
        </div>
      </section>

      {/* Category tiles */}
      <section className="section container">
        <h2 className="section-title">Shop By Category</h2>
        <div className="category-grid">
          {CATEGORIES.map((cat) => (
            <Link key={cat} to={`/products?category=${cat}`} className={`category-tile ${cat.toLowerCase()}`}>
              <span>{cat}</span>
              <small>Explore Collection →</small>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-head">
            <div><h2 className="section-title">Trending Now</h2><p className="muted">The hottest picks this week</p></div>
            <Link to="/products" className="link-arrow">View All →</Link>
          </div>
          {loading ? <p className="muted center">Loading products…</p> : (
            <div className="product-grid">
              {products.filter((p) => p.isTrending).slice(0, 4).map((p) => (
                <ProductCard key={p._id} product={p}
                  wishlisted={wishlist.includes(p._id)} onToggleWishlist={toggleWishlist} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Sale banner */}
      <section className="sale-banner">
        <div className="container center">
          <span className="eyebrow">Limited Time Offer</span>
          <h2>END OF SEASON SALE</h2>
          <p>Up to 70% off on top Nepalese and international brands.</p>
          <Link to="/products" className="btn btn-light">Shop The Sale</Link>
        </div>
      </section>

      {/* New arrivals */}
      <section className="section container">
        <h2 className="section-title">New Arrivals</h2>
        {loading ? <p className="muted center">Loading products…</p> : (
          <div className="product-grid">
            {products.filter((p) => p.isNewArrival).slice(0, 4).map((p) => (
              <ProductCard key={p._id} product={p}
                wishlisted={wishlist.includes(p._id)} onToggleWishlist={toggleWishlist} />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default Home;
