import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-content">
        <h3>Cafe Italia</h3>
        <p>123 Main Road, Manchester, M8 9JN</p>
        <p>📞 0161 795 5502</p>
        <p>✉️ reservations@istanbulrestaurantmanchester.co.uk</p>
      </div>
      <p className="copyright">
        © {new Date().getFullYear()} Cafe Italia. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
