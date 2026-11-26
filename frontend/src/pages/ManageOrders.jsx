import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import API_URL from "../api.js";

const ManageOrders = ({ cart, wishlist }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get(`${API_URL}/order`)
      .then((response) => setOrders(response.data.result))
      .catch((requestError) => {
        setError(requestError.response?.data?.message || "Could not load orders");
      })
      .finally(() => setLoading(false));
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalSales = orders.reduce((sum, order) => sum + order.totalAmount, 0);

  return (
    <div>
      <Header cartCount={cartCount} wishlistCount={wishlist.length} />
      <main className="container section">
        <h2 className="section-title">Orders</h2>
        <p className="center muted">Recorded purchases: {orders.length} · Total: NPR {totalSales.toLocaleString()}</p>
        {loading ? <p className="center muted">Loading orders...</p> : error ? (
          <p className="center muted">{error}</p>
        ) : orders.length === 0 ? (
          <p className="center muted">No purchases have been recorded yet.</p>
        ) : (
          <div className="order-list">
            {orders.map((order) => (
              <article className="order-card" key={order._id}>
                <div className="order-card-header">
                  <div>
                    <h3>{order.buyerName}</h3>
                    <p className="muted">{order.buyerEmail || "Guest checkout"}</p>
                  </div>
                  <time className="muted" dateTime={order.createdAt}>
                    {new Date(order.createdAt).toLocaleString()}
                  </time>
                </div>
                <div className="order-lines">
                  {order.items.map((item) => (
                    <div className="order-line" key={`${order._id}-${item.productId}`}>
                      <span>{item.name} × {item.quantity}</span>
                      <span>NPR {item.lineTotal.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div className="order-total">
                  <span>Total purchased</span>
                  <strong>NPR {order.totalAmount.toLocaleString()}</strong>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ManageOrders;
