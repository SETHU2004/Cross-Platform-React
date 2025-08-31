import { useState, useEffect } from "react";
import axios from "axios";
import "./../../App.css";

export default function CustomerProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://10.26.232.150:8000/api/products").then(res => setProducts(res.data));
  }, []);

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find(item => item.id === product.id);
    if (existing) existing.qty += 1;
    else cart.push({ ...product, qty: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
  };

  return (
    <div className="grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "15px" }}>
      {products.map(p => (
        <div key={p.id} className="card">
          <img src={p.image_url} alt={p.name} style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }} />
          <h3>{p.name}</h3>
          <p>₹{p.price}</p>
          <button className="button-primary" onClick={() => addToCart(p)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}
