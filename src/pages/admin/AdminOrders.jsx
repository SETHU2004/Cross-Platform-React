import { useEffect, useState } from "react";
import axios from "axios";
import "./../../App.css";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://10.26.232.150:8000/api/orders");
      setOrders(res.data.data || []);
    } catch (err) {
      console.error("Error fetching orders:", err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) return <p>Loading orders...</p>;

  return (
    <div>
      <h1>Admin Orders</h1>
      {orders.length === 0 ? <p>No orders found.</p> : (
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
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
