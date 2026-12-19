
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./VegFoods.css";

const vegItems = [
  { id: 1, name: "Veg Biryani", price: 120, image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500" },
  { id: 2, name: "Paneer Butter Masala", price: 180, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500" },
  { id: 3, name: "Masala Dosa", price: 80, image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500" },
  { id: 4, name: "Veg Fried Rice", price: 110, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500" },
  { id: 5, name: "Veg Pizza", price: 150, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500" },
  { id: 6, name: "Veg Burger", price: 100, image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500" }
];

function VegFoods() {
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
    <div className="food-page veg-page">
      <h1>🥗 Vegetarian Foods</h1>
      <p>Fresh, healthy and delicious vegetarian dishes.</p>

      <div className="food-container">
        {vegItems.map((item) => (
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

export default VegFoods;
