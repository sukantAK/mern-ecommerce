import React from "react";

const ProductList = ({ products, addToCart }) => {
  return (
    <div className="products">
      <h2>Products</h2>
      <div className="product-grid">
        {products.length === 0 && <p>No products available.</p>}
        {products.map((product) => (
          <div className="product-card" key={product._id}>
            <img
              src={product.image || "https://via.placeholder.com/200x150"}
              alt={product.name}
            />
            <h3>{product.name}</h3>
            <p className="price">₹{product.price}</p>
            <p className="desc">{product.description}</p>
            <button onClick={() => addToCart(product)}>Add to cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
