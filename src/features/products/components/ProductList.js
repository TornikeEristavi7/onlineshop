// src/features/products/components/ProductList.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "./ProductList.css";

function ProductList({ products, addToCart }) {
  const navigate = useNavigate();

  return (
    <div className="products-page">
      <h2>🛍️ Our Products</h2>
      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="product-image" onClick={() => navigate(`/products/${product.id}`)}>
              <img src={product.image} alt={product.title} />
            </div>
            <div className="product-info">
              <h3>{product.title}</h3>
              <p className="product-price">${product.price.toFixed(2)}</p>
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
