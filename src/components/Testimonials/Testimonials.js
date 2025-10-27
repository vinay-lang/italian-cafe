import React from "react";
import "./Testimonials.css";

function Testimonials() {
  const reviews = [
    {
      name: "Sophie Turner",
      text: "The best Italian coffee in town! Cozy atmosphere and friendly staff.",
    },
    {
      name: "Liam Johnson",
      text: "Loved the tiramisu! The experience felt like being in Italy.",
    },
    {
      name: "Emily Clark",
      text: "Highly recommend! Excellent service and authentic flavors.",
    },
  ];

  return (
    <section className="testimonials" id="testimonials">
      <h2>What Our Customers Say</h2>
      <div className="testimonials-container">
        {reviews.map((review, index) => (
          <div className="testimonial-card" key={index}>
            <p>"{review.text}"</p>
            <h4>- {review.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
