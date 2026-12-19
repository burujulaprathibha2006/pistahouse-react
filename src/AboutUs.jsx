
import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-page">

      <section className="about-banner">
        <h1>About Us</h1>
        <p>Good Food, Great Taste, Happy Moments!</p>
      </section>

      <section className="about-content">
        <h2>Welcome to Foodie's Hub</h2>

        <p>
          Foodie's Hub is an online food ordering website
          where customers can explore and order their
          favourite foods easily.
        </p>

        <p>
          We provide delicious vegetarian foods,
          non-vegetarian foods and desserts.
          Our goal is to make food ordering simple,
          convenient and enjoyable.
        </p>

        <div className="about-features">
          <div>
            <h3>🥗 Fresh Food</h3>
            <p>Quality food and fresh ingredients.</p>
          </div>

          <div>
            <h3>🍕 Wide Menu</h3>
            <p>Different food varieties for everyone.</p>
          </div>

          <div>
            <h3>❤️ Customer Satisfaction</h3>
            <p>Making every food experience special.</p>
          </div>
        </div>

        <h2>Our Mission</h2>
        <p>
          Our mission is to provide a simple and
          user-friendly online food ordering experience.
        </p>
      </section>
    </div>
  );
}

export default AboutUs;
