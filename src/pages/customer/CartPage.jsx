import { useEffect, useState } from "react";
import axios from "axios";
import "./../../App.css";

export default function CartPage() {
  const [cart, setCart] = useState([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  // Remove item from cart
  const removeFromCart = (id) => {
    const newCart = cart.filter(item => item.id !== id);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  // Place order
  const placeOrder = async () => {
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    try {
      const payload = {
        items: cart.map(c => ({
            id: c.id,   
          product_id: c.id,
          quantity: c.qty
        }))
      };

      const res = await axios.post("http://10.26.232.150:8000/api/orders", payload);
      alert("Order placed successfully!");
      
      // Clear cart
      localStorage.removeItem("cart");
      setCart([]);
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Failed to place order");
    }
  };

  // Calculate total
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="card" style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h1>Your Cart</h1>
      {cart.length === 0 && <p>Your cart is empty</p>}
      
      {cart.map(item => (
        <div key={item.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
          <div>
            <h3>{item.name}</h3>
            <p>₹{item.price} × {item.qty}</p>
          </div>
          <button className="button-danger" onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}

      {cart.length > 0 && (
        <>
          <hr />
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", marginTop: "10px" }}>
            <span>Total:</span>
            <span>₹{total}</span>
          </div>
          <button className="button-primary" style={{ marginTop: "15px", width: "100%" }} onClick={placeOrder}>
            Place Order
          </button>
        </>
      )}
    </div>
  );
}
