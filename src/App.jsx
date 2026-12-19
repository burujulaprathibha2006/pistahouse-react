import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useSelector } from "react-redux";

import Home from "./Home";
import VegFoods from "./VegFoods";
import NonVegFoods from "./NonVegFoods";
import Desserts from "./Desserts";
import Cart from "./Cart";
import AboutUs from "./AboutUs";

import "./App.css";

function App() {
  const cartItems = useSelector((state) => state.cart);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>
      <nav className="navbar">
        <h2 className="logo">🍴 Foodie's Hub</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/veg">Veg Foods</Link>
          <Link to="/nonveg">NonVeg Foods</Link>
          <Link to="/desserts">Desserts</Link>
          <Link to="/cart">Cart ({cartItems.length})</Link>
          <Link to="/about">About Us</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/veg" element={<VegFoods />} />
        <Route path="/nonveg" element={<NonVegFoods />} />
        <Route path="/desserts" element={<Desserts />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<AboutUs />} />
      </Routes>

      <footer className="footer">
        <p>© 2026 Pista House | All Rights Reserved</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;
