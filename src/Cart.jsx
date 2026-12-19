
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import QRCode from "react-qr-code";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  increment,
  decrement,
  removeFromCart,
  clearCart
} from "./CartSlice";

import "./Cart.css";

function Cart() {
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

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
          </div>
        </>
      )}

      <ToastContainer />
    </div>
  );
}

export default Cart;
