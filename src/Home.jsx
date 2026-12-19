
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Delicious Food, Delivered Fresh!</h1>
          <p>
            Enjoy your favourite meals, tasty desserts
            and delicious food at your doorstep.
          </p>
          <Link to="/veg" className="order-btn">
            Order Now
          </Link>
        </div>
      </section>

      <section className="home-categories">
        <h2>Explore Our Menu</h2>

        <div className="category-container">
          <Link to="/veg" className="category-card">
            <img src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500" />
            <h3>Veg Foods</h3>
          </Link>

          <Link to="/nonveg" className="category-card">
            <img src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500" />
            <h3>Non Veg Foods</h3>
          </Link>

          <Link to="/desserts" className="category-card">
            <img src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" />
            <h3>Desserts</h3>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;