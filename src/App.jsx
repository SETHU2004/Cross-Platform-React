import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CustomerProducts from "./pages/customer/CustomerProducts";
import CartPage from "./pages/customer/CartPage";
import KitchenPOS from "./pages/kitchen/KitchenPOS";
import AdminDashboard from "./AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminOrders from "./pages/admin/AdminOrders";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <div className="app-content">
          <Routes>
            <Route path="/customer" element={<CustomerProducts />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/kitchen" element={<KitchenPOS />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/products" element={<AdminProducts />} />
            <Route path="/admin/orders" element={<AdminOrders />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
