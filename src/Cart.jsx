
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import QRCode from "react-qr-code";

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

  // Enter your UPI ID here
  const upiId = "9390241021@ybl";

  const upiLink =
    `upi://pay?pa=${upiId}` +
    `&pn=Prathibha%20Hub` +
    `&am=${total.toFixed(2)}` +
    `&cu=INR`;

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
                      onClick={() =>
                        dispatch(decrement(item.id))
                      }
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        dispatch(increment(item.id))
                      }
                    >
                      +
                    </button>
                  </div>

                  <h4>
                    Subtotal: ₹{item.price * item.quantity}
                  </h4>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      dispatch(removeFromCart(item.id))
                    }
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
              onClick={() => dispatch(clearCart())}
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
    </div>
  );
}

export default Cart;