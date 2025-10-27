import React, { useState, useEffect } from "react";
import "./App.css";

// Import all components
import Navbar from "./components/Navbar/Navbar";
import HeroSection from "./components/HeroSection/HeroSection";
import AboutSection from "./components/AboutSection/AboutSection";
import MenuSection from "./components/MenuSection/MenuSection";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";

function App() {
  const [loading, setLoading] = useState(true);

  // Set preloader duration
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500); // 2.5 seconds
    return () => clearTimeout(timer);
  }, []);
if (loading) {
  return (
    <div id="preloader">
      <div className="loader-scene">
        <div className="coffee-cup">
          <div className="cup-body"></div>
          <div className="cup-handle"></div>
          <div className="steam"></div>
        </div>

        <div className="pasta-pan">
          <div className="pan"></div>
          <div className="pasta"></div>
        </div>

        <h1>Preparing your order...</h1>
        <p>Brewing coffee ☕ & tossing pasta 🍝 just for you...</p>
      </div>
    </div>
  );
}


  return (
    <div className="App">
      {/* Navigation Bar */}
      <Navbar />

      {/* Hero / Landing Section */}
      <HeroSection />

      {/* About Us Section */}
      <AboutSection />

      {/* Menu Section */}
      <MenuSection />

      {/* Testimonials Section */}
      <Testimonials />

      {/* Footer Section */}
      <Footer />
    </div>
  );
}

export default App;
