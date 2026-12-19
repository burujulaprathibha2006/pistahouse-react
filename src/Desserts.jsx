
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./Desserts.css";

const dessertItems = [
  { id: 13, name: "Chocolate Cake", price: 120, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500" },
  { id: 14, name: "Ice Cream", price: 80, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" },
  { id: 15, name: "Gulab Jamun", price: 60, image: "https://images.unsplash.com/photo-1666190092159-8a3e6f3e8d5c?w=500" },
  { id: 16, name: "Donuts", price: 90, image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500" },
  { id: 17, name: "Cupcakes", price: 100, image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500" },
  { id: 18, name: "Waffles", price: 130, image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500" }
];

function Desserts() {
  const dispatch = useDispatch();

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));

    toast.success(`${item.name} added to cart!`, {
      position: "top-right",
      autoClose: 2000,
      theme: "colored"
    });
  };

  return (
    <div className="food-page desserts-page">
      <h1>🍰 Delicious Desserts</h1>
      <p>Make your day sweeter with our desserts.</p>

      <div className="food-container">
        {dessertItems.map((item) => (
          <div className="food-card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="food-info">
              <h3>{item.name}</h3>
              <h4>₹{item.price}</h4>

              <button onClick={() => handleAddToCart(item)}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      <ToastContainer />
    </div>
  );
}

export default Desserts;
