import React, { useState } from "react";
import "./MenuSection.css";

const menuItems = [
  {
    name: "Margherita Pizza",
    price: "₹299",
    image: "https://cdn.pixabay.com/photo/2017/12/09/08/18/pizza-3007395_1280.jpg",
  },
  {
    name: "Pasta Alfredo",
    price: "₹349",
    image: "https://cdn.pixabay.com/photo/2020/05/17/20/26/pasta-5183618_1280.jpg",
  },
  {
    name: "Cappuccino",
    price: "₹149",
    image: "https://cdn.pixabay.com/photo/2016/03/05/19/02/coffee-1239222_1280.jpg",
  },
  {
    name: "Tiramisu",
    price: "₹199",
    image: "https://cdn.pixabay.com/photo/2021/07/08/17/27/tiramisu-6395743_1280.jpg",
  },
  {
    name: "Garlic Bread",
    price: "₹99",
    image: "https://cdn.pixabay.com/photo/2017/04/08/23/03/garlic-bread-2218868_1280.jpg",
  },
];



export default function MenuSection() {
  const [showMenu, setShowMenu] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);

  return (
    <section className="menu-section">
      <h2 className="menu-title">Explore Our Menu</h2>

      <div className="menu-buttons">
        <button className="explore-btn" onClick={() => setShowMenu(!showMenu)}>
          {showMenu ? "Hide Menu" : "Explore Menu"}
        </button>

        <button className="scan-btn" onClick={() => setShowQRModal(true)}>
          📱 Scan to View Full Menu
        </button>
      </div>

      {showMenu && (
        <div className="menu-items">
          {menuItems.map((item, index) => (
            <div className="menu-card" key={index}>
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>{item.price}</p>
            </div>
          ))}
        </div>
      )}

      {showQRModal && (
        <div className="qr-modal">
          <div className="qr-content">
            <span className="close-btn" onClick={() => setShowQRModal(false)}>
              ✖
            </span>
            <h2>Scan to View Our Full Menu</h2>
            <img
              src="https://api.qrserver.com/v1/create-qr-code/?data=https://your-cafe-menu-link.com&size=200x200"
              alt="QR Code"
              className="qr-image"
            />
            <p>Open your camera or QR app to scan</p>
          </div>
        </div>
      )}
    </section>
  );
}
