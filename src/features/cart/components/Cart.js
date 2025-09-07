// src/features/cart/components/Cart.js
import React from "react";
import "./Cart.css";

function Cart({ cartItems, removeFromCart }) {
  const total = cartItems.reduce((sum, item) => sum + (Number(item.price) || 0), 0);

  return (
    <div className="cart-container">
      <h2>🛒 Your Cart</h2>
      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cartItems.map((item) => (
              <li key={item.cartId} className="cart-item">
                <div className="cart-left">
                  <img src={item.image} alt={item.title} />
                  <div>
                    <h3>{item.title}</h3>
                    <p className="cart-price">${item.price}</p>
                  </div>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item.cartId)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <div className="cart-total">
            <h3>Total: ${total.toFixed(2)}</h3>
            <button
              className="checkout-btn"
              onClick={() => alert("Checkout not implemented yet")}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
