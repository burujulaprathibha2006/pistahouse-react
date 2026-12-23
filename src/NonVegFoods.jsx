
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./NonVegFoods.css";

const nonVegItems = [
  { id: 7, name: "Chicken Biryani", price: 180, image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500" },
  { id: 8, name: "Chicken Curry", price: 160, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500" },
  { id: 9, name: "Chicken Tikka", price: 200, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500" },
  { id: 10, name: "Fish Fry", price: 180, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500" },
  { id: 11, name: "Mutton Biryani", price: 250, image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500" },
  { id: 12, name: "Chicken Wings", price: 190, image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500" },
  
];

function NonVegFoods() {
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
    <div className="food-page nonveg-page">
      <h1>🍗 Non-Vegetarian Foods</h1>
      <p>Enjoy our delicious non-vegetarian specials.</p>

      <div className="food-container">
        {nonVegItems.map((item) => (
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

export default NonVegFoods;
