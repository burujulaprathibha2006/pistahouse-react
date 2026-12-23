
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import QRCode from "react-qr-code";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import {
  increment,
  decrement,
  removeFromCart,
  clearCart
} from "./CartSlice";

import "./Cart.css";
import confetti from "canvas-confetti";

function Cart() {
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const [customerEmail, setCustomerEmail] = useState("");
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const platformFee = total * 0.15;
const taxes = total * 0.02;
const grandTotal = total + platformFee + taxes;
  

  const upiId = "9390241021@ybl";

  const upiLink =
    `upi://pay?pa=${upiId}` +
    `&pn=Prathibha%20Hub` +
    `&am=${total.toFixed(2)}` +
    `&cu=INR`;

  // Increase Quantity
  const handleIncrement = (item) => {
    dispatch(increment(item.id));

    toast.success(`${item.name} quantity increased!`, {
      position: "top-right",
      autoClose: 2000,
      theme: "colored"
    });
  };

  // Decrease Quantity
  const handleDecrement = (item) => {
    dispatch(decrement(item.id));

    if (item.quantity === 1) {
      toast.info(`${item.name} removed from cart!`, {
        position: "top-right",
        autoClose: 2000,
        theme: "colored"
      });
    } else {
      toast.warning(`${item.name} quantity decreased!`, {
        position: "top-right",
        autoClose: 2000,
        theme: "colored"
      });
    }
  };

  // Remove Item
  const handleRemove = (item) => {
    dispatch(removeFromCart(item.id));

    toast.error(`${item.name} removed from cart!`, {
      position: "top-right",
      autoClose: 2000,
      theme: "colored"
    });
  };

  // Clear Cart
  const handleClearCart = () => {
    if (cartItems.length === 0) {
      toast.warning("Your cart is already empty!");
      return;
    }

    dispatch(clearCart());

    toast.success("All items removed from cart!", {
      position: "top-right",
      autoClose: 2000,
      theme: "colored"
    });
  };
   const templateParams = {
    order_id: "ORDER123",
    orders: cartItems.map((item) => ({
      name: item.name,
      price: (item.price * item.quantity).toFixed(2),
      units: item.quantity,
    })),
    cost: {
      platform:  platformFee.toFixed(2),
      taxes: taxes.toFixed(2) ,
      grandtotal: grandTotal.toFixed(2),
      total: total.toFixed(2),
    },
    email: customerEmail,
  };

 let handleCheckout = () => {
    emailjs.send(
        "service_70s85vv",
        "template_nilph8a",
        templateParams,
        "3BeJCloqK8xJKqxhn",
      )
      .then(() => {
        // alert("✅ Email sent successfully");
        Swal.fire({
      icon: "success",
		
      title: "✅ Order Placed!",
      text: `Your order has been placed successfully.\nOrder ID: ${12345}`,

	  showConfirmButton: true,
	  confirmButtonText: "Track Order",
	  confirmButtonColor: "#2563eb", 
	  
	  showCancelButton: true,
      cancelButtonText: "Close",
      cancelButtonColor: "#ef4444", 

	  timer: 3000, 
      timerProgressBar: true,
    }).then(() => {
  confetti({
    particleCount: 100,
    spread: 120,
    shapes: ["circle"],
    scalar: 3,
    gravity: -0.5,
    colors: ["#ff0000", "#ff69b4", "#0000ff", "#ffff00", "#00ff00"],
    ticks: 300,
  });
});
      })
     .catch((error) => {alert("❌ Email sending failed:", error);});
  };
  
  return (
    <div className="cart-page">
      <h1>🛒 My Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your Cart is Empty!</h2>
          <p>Add your favourite food items.</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-details">
                  <h3>{item.name}</h3>
                  <p>Price: ₹{item.price}</p>

                  <div className="quantity">
                    <button
                      onClick={() => handleDecrement(item)}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => handleIncrement(item)}
                    >
                      +
                    </button>
                  </div>

                  <h4>
                    Subtotal: ₹{item.price * item.quantity}
                  </h4>

                  <button
                    className="remove-btn"
                    onClick={() => handleRemove(item)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Total Amount: ₹{total}</h2>

            <button
              className="clear-btn"
              onClick={handleClearCart}
            >
              Clear Cart
            </button>
          </div>

          {/* QR CODE PAYMENT SECTION */}

          <div className="payment-section">
            <h2>💳 Scan & Pay</h2>

            <p>Scan this QR code using any UPI app.</p>

            <div className="qr-box">
              <QRCode
                value={upiLink}
                size={200}
                level="H"
              />
            </div>

            <h3>Pay Amount: ₹{total}</h3>

            <p>UPI ID: {upiId}</p>

            <p className="payment-note">
              Google Pay | PhonePe | Paytm
            </p>
            <div>
            <label> 📧 Enter your Gmail to receive order confirmation </label>
            <input
            type="email"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            placeholder="you@example.com"
           />
           <button onClick={handleCheckout}>✅ Checkout & Send Email</button>
           </div>
          </div>
        </>
      )}

      <ToastContainer />
    </div>
  );
}

export default Cart;
