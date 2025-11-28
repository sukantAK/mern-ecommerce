import React, { useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000";

const Register = ({ onRegisterSuccess }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post(`${API_BASE}/api/auth/register`, {
        name,
        email,
        password
      });
      console.log("Register success:", res.data);
      onRegisterSuccess(res.data);
    } catch (err) {
      console.error("Register error:", err.response?.data || err.message);
      setError(
        err?.response?.data?.message ||
          "Registration failed. Please try again."
      );
    }
  };

  return (
    <div className="auth-container">
      <h2>Register</h2>
      <form onSubmit={submitHandler} className="auth-form">
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="error-text">{error}</p>}
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
