import { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import ProductCard from "../components/ProductCard.jsx";
import API_URL from "../api.js";

const Products = ({ cart, wishlist, toggleWishlist }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [params, setParams] = useSearchParams();

  const search = params.get("search") || "";
  const category = params.get("category") || "";

  // Query params change -> axios GET with ?search=&category= -> backend filter.
  useEffect(() => {
    setLoading(true);
    axios.get(`${API_URL}/product`, { params: { search, category } })
      .then((res) => setProducts(res.data.result))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [search, category]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div>
      <Header cartCount={cartCount} wishlistCount={wishlist.length} />
      <main className="container section">
        <h2 className="section-title">{category ? `${category}'s Collection` : "All Products"}</h2>

        <div className="filters">
          <input
            placeholder="Search products…"
            value={search}
            onChange={(e) => setParams(e.target.value ? { search: e.target.value } : {}, { replace: true })}
          />
          <select value={category} onChange={(e) => setParams(e.target.value ? { category: e.target.value } : {}, { replace: true })}>
            <option value="">All Categories</option>
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </select>
        </div>

        {loading ? <p className="muted center">Loading products…</p> : products.length === 0 ? (
          <p className="muted center">No products found.</p>
        ) : (
          <div className="product-grid">
            {products.map((p) => (
              <ProductCard key={p._id} product={p}
                wishlisted={wishlist.includes(p._id)} onToggleWishlist={toggleWishlist} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Products;
