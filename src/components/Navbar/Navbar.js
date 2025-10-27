import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="header">
      {/* ===== Topbar Section ===== */}
      <div className="topbar">
        <div className="topbar-left">
          <span>📍 Road, Manchester, M8 9JN</span>
          <span>🕒 Mon–Sat 11am–11:30pm | Sun 12pm–11pm</span>
        </div>
        <div className="topbar-right">
          <span>📞 0161 795 5502</span>
          <span>✉️ reservations@istanbulrestaurantmanchester.co.uk</span>
        </div>
      </div>

      {/* ===== Main Navbar Section ===== */}
      <nav className="navbar">
        <div className="logo">☕ Café Italia</div>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#specials">Specials</a></li>
          <li><a href="#testimonials">Testimonials</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <button className="book-btn">Book a Table</button>
      </nav>
    </header>
  );
}

export default Navbar;
