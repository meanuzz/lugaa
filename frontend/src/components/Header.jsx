import { useState, useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";

const Header = ({ cartCount, wishlistCount }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const submitSearch = (e) => {
    e.preventDefault();
    navigate(search.trim() ? `/products?search=${encodeURIComponent(search.trim())}` : "/products");
    setMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <button className="icon-btn menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? "✕" : "☰"}
        </button>

        <Link to="/" className="brand">Lugaa</Link>

        <nav className={`main-nav ${menuOpen ? "open" : ""}`}>
          <NavLink to="/products?category=Men" onClick={() => setMenuOpen(false)}>Men</NavLink>
          <NavLink to="/products?category=Women" onClick={() => setMenuOpen(false)}>Women</NavLink>
          <NavLink to="/products?category=Kids" onClick={() => setMenuOpen(false)}>Kids</NavLink>
          <NavLink to="/products" onClick={() => setMenuOpen(false)}>Shop All</NavLink>
          {user?.role === "admin" && (
            <>
              <NavLink to="/admin/products" onClick={() => setMenuOpen(false)}>Products</NavLink>
              <NavLink to="/admin/users" onClick={() => setMenuOpen(false)}>Users</NavLink>
              <NavLink to="/admin/orders" onClick={() => setMenuOpen(false)}>Orders</NavLink>
            </>
          )}
        </nav>

        <div className="header-actions">
          <form className="search-form" onSubmit={submitSearch}>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products and brands"
              aria-label="Search"
            />
          </form>
          {user ? (
            <div className="account-menu">
              <span className="account-name">{user.name}</span>
              <button className="text-btn" onClick={handleLogout}>Logout</button>
            </div>
          ) : (
            <Link to="/login" className="account-link">Sign in</Link>
          )}
          <Link to="/wishlist" className="action-link">♥ <span>Wishlist</span>{wishlistCount > 0 && <b>{wishlistCount}</b>}</Link>
          <Link to="/cart" className="action-link">🛍 <span>Bag</span>{cartCount > 0 && <b>{cartCount}</b>}</Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
