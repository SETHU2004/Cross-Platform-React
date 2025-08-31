import { useEffect, useState } from "react";
import axios from "axios";
import "./../../App.css";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", image_url: "" });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await axios.get("http://10.26.232.150:8000/api/products");
    setProducts(res.data);
  };

  const addProduct = async () => {
    await axios.post("http://10.26.232.150:8000/api/products", form);
    setForm({ name: "", price: "", image_url: "" });
    fetchProducts();
  };

  const deleteProduct = async (id) => {
    await axios.delete(`http://10.26.232.150:8000/api/products/${id}`);
    fetchProducts();
  };

  return (
    <div>
      <h1>Admin Products</h1>

      <div className="card">
        <h3>Add Product</h3>
        <input className="input" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input className="input" placeholder="Price" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
        <input className="input" placeholder="Image URL" value={form.image_url} onChange={e => setForm({ ...form, image_url: e.target.value })} />
        <button className="button-primary" onClick={addProduct}>Add Product</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "15px", marginTop: "20px" }}>
        {products.map(p => (
          <div key={p.id} className="card">
            <img src={p.image_url} alt={p.name} style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }} />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button className="button-danger" onClick={() => deleteProduct(p.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
