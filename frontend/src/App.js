import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Login from "./components/Login";
import Register from "./components/Register";
import AdminProductForm from "./components/AdminProductForm";
import Checkout from "./components/Checkout";

const API_BASE = "http://localhost:5000";

function App() {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState("");
  const [view, setView] = useState("home"); // "home", "login", "register", "admin", "checkout"

  // Load user from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("ecomUser");
    if (saved) {
      const parsed = JSON.parse(saved);
      setUser(parsed.user);
      setToken(parsed.token);
    }
  }, []);

  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/products`);
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item._id === product._id);
      if (existing) {
        return prev.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item._id !== id));
  };

  const changeQuantity = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item._id === id
            ? { ...item, quantity: Math.max(1, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleAuthSuccess = (data) => {
    setUser(data.user);
    setToken(data.token);
    localStorage.setItem("ecomUser", JSON.stringify(data));
    setView("home");
  };

  const handleLogout = () => {
    setUser(null);
    setToken("");
    localStorage.removeItem("ecomUser");
    setView("home");
  };

  const handleProductCreated = () => {
    fetchProducts();
  };

  const handleOrderSuccess = () => {
    setCartItems([]); // clear cart after order
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  let content = null;
  if (view === "login") {
    content = <Login onLoginSuccess={handleAuthSuccess} />;
  } else if (view === "register") {
    content = <Register onRegisterSuccess={handleAuthSuccess} />;
  } else if (view === "admin") {
    content = (
      <AdminProductForm
        token={token}
        onProductCreated={handleProductCreated}
      />
    );
  } else if (view === "checkout") {
    content = (
      <Checkout
        cartItems={cartItems}
        totalAmount={totalAmount}
        token={token}
        onOrderSuccess={handleOrderSuccess}
      />
    );
  } else {
    // home
    content = (
      <div className="container">
        <ProductList products={products} addToCart={addToCart} />
        <Cart
          cartItems={cartItems}
          removeFromCart={removeFromCart}
          changeQuantity={changeQuantity}
          totalAmount={totalAmount}
          onCheckout={() => setView("checkout")}
        />
      </div>
    );
  }

  return (
    <div>
      <Navbar
        cartCount={cartCount}
        user={user}
        onLogout={handleLogout}
        setView={setView}
      />
      {view !== "home" && view !== "checkout" && (
        <div className="page-container">{content}</div>
      )}
      {(view === "home" || view === "checkout") && content}
    </div>
  );
}

export default App;
