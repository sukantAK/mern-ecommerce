import React from "react";

const Navbar = ({ cartCount, user, onLogout, setView }) => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="logo" onClick={() => setView("home")}>
          MyShop
        </h1>
      </div>
      <div className="navbar-right">
        <span className="nav-link" onClick={() => setView("home")}>
          Home
        </span>
        {user?.isAdmin && (
          <span className="nav-link" onClick={() => setView("admin")}>
            Admin
          </span>
        )}
        <span className="nav-link" onClick={() => setView("checkout")}>
          Checkout
        </span>
        <div className="cart-info">
          🛒 <span>Cart: {cartCount}</span>
        </div>
        {user ? (
          <>
            <span className="nav-link">Hi, {user.name}</span>
            <button onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <button onClick={() => setView("login")}>Login</button>
            <button onClick={() => setView("register")}>Register</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
