import React, { useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000";

const Checkout = ({ cartItems, totalAmount, token, onOrderSuccess }) => {
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  if (cartItems.length === 0) {
    return <p>Your cart is empty.</p>;
  }

  const submitHandler = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!token) {
      setError("You must be logged in to place an order.");
      return;
    }

    try {
      const items = cartItems.map((item) => ({
        product: item._id,
        name: item.name,
        qty: item.quantity,
        price: item.price
      }));

      const shippingAddress = {
        fullName,
        address,
        city,
        country,
        postalCode
      };

      await axios.post(
        `${API_BASE}/api/orders`,
        { items, totalAmount, shippingAddress },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage("Order placed successfully!");
      if (onOrderSuccess) onOrderSuccess();
    } catch (err) {
      console.error("Order error:", err.response?.data || err.message);
      setError(
        err?.response?.data?.message ||
          "Error placing order. Please try again."
      );
    }
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      <p>Total Amount: ₹{totalAmount}</p>
      <form onSubmit={submitHandler} className="checkout-form">
        <label>Full Name</label>
        <input value={fullName} onChange={(e) => setFullName(e.target.value)} />
        <label>Address</label>
        <input value={address} onChange={(e) => setAddress(e.target.value)} />
        <label>City</label>
        <input value={city} onChange={(e) => setCity(e.target.value)} />
        <label>Country</label>
        <input value={country} onChange={(e) => setCountry(e.target.value)} />
        <label>Postal Code</label>
        <input
          value={postalCode}
          onChange={(e) => setPostalCode(e.target.value)}
        />
        {message && <p className="success-text">{message}</p>}
        {error && <p className="error-text">{error}</p>}
        <button type="submit">Place Order</button>
      </form>
    </div>
  );
};

export default Checkout;
