import React, { useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000";

const AdminProductForm = ({ token, onProductCreated }) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      const res = await axios.post(
        `${API_BASE}/api/products`,
        { name, price: Number(price), image, description },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setMessage("Product created successfully!");
      setName("");
      setPrice("");
      setImage("");
      setDescription("");
      if (onProductCreated) onProductCreated(res.data);
    } catch (err) {
      console.error("Admin product error:", err.response?.data || err.message);
      setError(
        err?.response?.data?.message ||
          "Error creating product (admin only)."
      );
    }
  };

  if (!token) {
    return <p>You must be logged in as admin.</p>;
  }

  return (
    <div className="admin-container">
      <h2>Admin - Add Product</h2>
      <form onSubmit={submitHandler} className="admin-form">
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />
        <label>Price</label>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <label>Image URL</label>
        <input value={image} onChange={(e) => setImage(e.target.value)} />
        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {message && <p className="success-text">{message}</p>}
        {error && <p className="error-text">{error}</p>}
        <button type="submit">Create Product</button>
      </form>
    </div>
  );
};

export default AdminProductForm;
