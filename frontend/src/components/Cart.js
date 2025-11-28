import React from "react";

const Cart = ({
  cartItems,
  removeFromCart,
  changeQuantity,
  totalAmount,
  onCheckout
}) => {
  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cartItems.length === 0 && <p>Cart is empty.</p>}

      {cartItems.map((item) => (
        <div className="cart-item" key={item._id}>
          <div>
            <h4>{item.name}</h4>
            <p>
              ₹{item.price} x {item.quantity}
            </p>
          </div>
          <div className="cart-controls">
            <button onClick={() => changeQuantity(item._id, -1)}>-</button>
            <button onClick={() => changeQuantity(item._id, 1)}>+</button>
            <button onClick={() => removeFromCart(item._id)}>Remove</button>
          </div>
        </div>
      ))}

      <hr />
      <h3>Total: ₹{totalAmount}</h3>
      <button disabled={cartItems.length === 0} onClick={onCheckout}>
        Go to Checkout
      </button>
    </div>
  );
};

export default Cart;
