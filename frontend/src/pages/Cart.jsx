import { useRef, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import API_URL from "../api.js";

const Cart = ({ cart, removeFromCart, updateQuantity, onPurchaseComplete, wishlist }) => {
  const [isPurchasing, setIsPurchasing] = useState(false);
  const purchaseInProgress = useRef(false);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const completePurchase = async () => {
    if (purchaseInProgress.current || cart.length === 0) return;
    purchaseInProgress.current = true;
    setIsPurchasing(true);
    try {
      const response = await axios.post(`${API_URL}/order`, {
        items: cart.map((item) => ({ productId: item._id, quantity: item.quantity })),
      });
      toast.success(`Purchase completed: NPR ${response.data.result.totalAmount.toLocaleString()}`);
      onPurchaseComplete();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not complete purchase");
    } finally {
      purchaseInProgress.current = false;
      setIsPurchasing(false);
    }
  };

  return (
    <div>
      <Header cartCount={cartCount} wishlistCount={wishlist.length} />
      <main className="container section">
        <h2 className="section-title">Your Bag</h2>
        {cart.length === 0 ? <p className="muted">Your bag is empty.</p> : (
          <>
            {cart.map((item) => (
              <div key={item._id} className="cart-row">
                <img src={item.image} alt={item.name} />
                <div><strong>{item.brand}</strong><p className="muted">{item.name}</p></div>
                <span>NPR {(item.price * item.quantity).toLocaleString()}</span>
                <div className="qty">
                  <button onClick={() => updateQuantity(item._id, -1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, 1)}>+</button>
                </div>
                <button className="text-btn danger" onClick={() => removeFromCart(item._id)}>Remove</button>
              </div>
            ))}
            <div className="cart-total">
              <h3>Total: NPR {total.toLocaleString()}</h3>
              <p className="muted">No payment or sign-in required.</p>
              <button className="btn btn-primary" onClick={completePurchase} disabled={isPurchasing}>
                {isPurchasing ? "Processing..." : "Purchase"}
              </button>
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Cart;
