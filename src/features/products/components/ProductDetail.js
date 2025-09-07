import React from "react";
import { useParams } from "react-router-dom";
import "./ProductDetail.css";

function ProductDetail({ products, addToCart }) {
  const { id } = useParams();
  const product = products.find((p) => String(p.id) === id);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="product-detail">
      <img src={product.image} alt={product.title} className="detail-image" />
      <div className="detail-info">
        <h2>{product.title}</h2>
        <p className="detail-price">${product.price}</p>
        <p className="detail-category">Category: {product.category}</p>
        <p className="detail-desc">{product.description}</p>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductDetail;
