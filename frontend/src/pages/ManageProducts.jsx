import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import API_URL from "../api.js";

const emptyForm = {
  name: "", brand: "", description: "", price: "", originalPrice: "",
  category: "Men", subCategory: "", image: "", quantity: "",
  isTrending: false, isNewArrival: false,
};

const ManageProducts = ({ cart, wishlist }) => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const load = () => axios.get(`${API_URL}/product`)
    .then((res) => setProducts(res.data.result));

  useEffect(() => { load(); }, []);

  const change = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const submit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined,
      quantity: Number(form.quantity),
    };
    try {
      if (editingId) {
        await axios.patch(`${API_URL}/product/${editingId}`, payload);
        toast.success("Product updated");
      } else {
        await axios.post(`${API_URL}/product`, payload);
        toast.success("Product created");
      }
      setForm(emptyForm);
      setEditingId(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Save failed");
    }
  };

  const edit = (p) => {
    setEditingId(p._id);
    setForm({
      name: p.name, brand: p.brand, description: p.description || "",
      price: p.price, originalPrice: p.originalPrice || "", category: p.category,
      subCategory: p.subCategory || "", image: p.image || "", quantity: p.quantity,
      isTrending: p.isTrending, isNewArrival: p.isNewArrival,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await axios.delete(`${API_URL}/product/${id}`);
    toast.success("Product deleted");
    load();
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div>
      <Header cartCount={cartCount} wishlistCount={wishlist.length} />
      <main className="container section">
        <h2 className="section-title">Manage Products</h2>
        <form className="admin-form" onSubmit={submit}>
          <input name="name" placeholder="Name" value={form.name} onChange={change} required />
          <input name="brand" placeholder="Brand" value={form.brand} onChange={change} required />
          <input name="description" placeholder="Description" value={form.description} onChange={change} />
          <input name="price" type="number" placeholder="Price" value={form.price} onChange={change} required />
          <input name="originalPrice" type="number" placeholder="Original price (optional)" value={form.originalPrice} onChange={change} />
          <select name="category" value={form.category} onChange={change}>
            <option>Men</option><option>Women</option><option>Kids</option>
          </select>
          <input name="subCategory" placeholder="Sub-category" value={form.subCategory} onChange={change} />
          <input name="image" placeholder="Image URL" value={form.image} onChange={change} />
          <input name="quantity" type="number" placeholder="Quantity" value={form.quantity} onChange={change} required />
          <label className="check"><input name="isTrending" type="checkbox" checked={form.isTrending} onChange={change} /> Trending</label>
          <label className="check"><input name="isNewArrival" type="checkbox" checked={form.isNewArrival} onChange={change} /> New</label>
          <button className="btn btn-primary" type="submit">{editingId ? "Update" : "Create"}</button>
          {editingId && <button type="button" className="btn btn-outline" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel</button>}
        </form>

        <table className="admin-table">
          <thead><tr><th>Name</th><th>Brand</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td>{p.name}</td><td>{p.brand}</td><td>NPR {p.price.toLocaleString()}</td><td>{p.quantity}</td>
                <td>
                  <button className="text-btn" onClick={() => edit(p)}>Edit</button>
                  <button className="text-btn danger" onClick={() => remove(p._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
      <Footer />
    </div>
  );
};

export default ManageProducts;
