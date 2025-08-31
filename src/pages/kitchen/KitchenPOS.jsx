import { useEffect, useState } from "react";
import axios from "axios";
import "./../../App.css";

export default function KitchenPOS() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://10.26.232.150:8000/api/orders?status=pending");
      setOrders(res.data.data || []);
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://10.26.232.150:8000/api/orders/${id}/status`, { status });
      fetchOrders();
    } catch (err) {
      console.error("Error updating order:", err.response?.data || err.message);
      alert("Failed to update status");
    }
  };

  return (
    <div>
      <h1>🍳 Kitchen Orders</h1>
      {orders.length === 0 && <p>No pending orders</p>}
      <div style={{ display: "grid", gap: "15px" }}>
        {orders.map(order => (
          <div key={order.id} className="card">
            <h3>Order #{order.id}</h3>
            <p>Status: {order.status}</p>
            <ul>
              {order.items?.map(it => (
                <li key={it.id}>{it.product?.name} × {it.quantity}</li>
              ))}
            </ul>
            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
              <button className="button-primary" onClick={() => updateStatus(order.id, "accepted")}>Accept</button>
              <button className="button-primary" onClick={() => updateStatus(order.id, "preparing")}>Preparing</button>
              <button className="button-primary" onClick={() => updateStatus(order.id, "ready")}>Ready</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
