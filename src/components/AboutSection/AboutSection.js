import React from "react";
import "./AboutSection.css";

function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
            alt="Cafe Italia Interior"
          />
        </div>

        <div className="about-text">
          <h2>Our Story</h2>
          <p>
            Founded in the heart of Manchester, Café Italia brings the warmth
            of Italy to your table. Our mission is to serve fresh, authentic,
            and comforting Italian dishes made with love and locally sourced
            ingredients. Every cup of coffee and plate of pasta tells a story
            of passion and tradition.
          </p>
          <button className="about-btn">Discover More</button>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
