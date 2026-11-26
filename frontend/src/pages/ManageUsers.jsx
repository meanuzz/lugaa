import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import API_URL from "../api.js";

const ManageUsers = ({ cart, wishlist }) => {
  const [users, setUsers] = useState([]);
  const [purchaseSummary, setPurchaseSummary] = useState({});
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "member" });

  const load = async () => {
    try {
      const [usersResponse, ordersResponse] = await Promise.all([
        axios.get(`${API_URL}/user`),
        axios.get(`${API_URL}/order`),
      ]);
      setUsers(usersResponse.data.result);
      const summary = {};
      ordersResponse.data.result.forEach((order) => {
        if (!order.userId) return;
        const userId = String(order.userId);
        const current = summary[userId] || { count: 0, total: 0 };
        summary[userId] = {
          count: current.count + 1,
          total: current.total + order.totalAmount,
        };
      });
      setPurchaseSummary(summary);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not load users and purchases");
    }
  };

  useEffect(() => { load(); }, []);

  const create = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/user`, form);
      toast.success("User created");
      setForm({ name: "", email: "", password: "", role: "member" });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not create user");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    await axios.delete(`${API_URL}/user/${id}`);
    toast.success("User deleted");
    load();
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div>
      <Header cartCount={cartCount} wishlistCount={wishlist.length} />
      <main className="container section">
        <h2 className="section-title">Manage Users</h2>
        <form className="admin-form" onSubmit={create}>
          <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <input type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} minLength={6} required />
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="member">member</option><option value="admin">admin</option>
          </select>
          <button className="btn btn-primary" type="submit">Create User</button>
        </form>

        <table className="admin-table">
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Orders</th><th>Total spent</th><th>Action</th></tr></thead>
          <tbody>
            {users.map((u) => {
              const summary = purchaseSummary[u._id] || { count: 0, total: 0 };
              return (
              <tr key={u._id}>
                <td>{u.name}</td><td>{u.email}</td><td>{u.role}</td>
                <td>{summary.count}</td><td>NPR {summary.total.toLocaleString()}</td>
                <td><button className="text-btn danger" onClick={() => remove(u._id)}>Delete</button></td>
              </tr>
              );
            })}
          </tbody>
        </table>
      </main>
      <Footer />
    </div>
  );
};

export default ManageUsers;
