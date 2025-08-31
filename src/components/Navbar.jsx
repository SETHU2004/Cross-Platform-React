import { useState } from "react";

import "./Navbar.css"; // remove this

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="logo">🍔 FoodPOS</div>

          {/* Desktop Menu */}
          <div className={`menu ${isOpen ? "open" : ""}`}>
            <a href="/customer">Customer</a>
            <a href="/cart">Cart</a>
            <a href="/kitchen">Kitchen</a>
            <a href="/admin">AdminDashboard</a>
            
          </div>

          {/* Mobile Toggle */}
          <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
            ☰
          </button>
        </div>
      </nav>
    </>
  );
}
