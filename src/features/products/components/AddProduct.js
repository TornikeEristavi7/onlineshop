// src/features/products/components/AddProduct.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddProduct.css";

function AddProduct({ onAdd }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !price || !category || !description || !file) {
      alert("Please fill all fields and select an image.");
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    onAdd({ title, price: Number(price), category, description, image: imageUrl });
    navigate("/products");
  };

  return (
    <div className="add-product-container">
      <h2>➕ Add New Product</h2>
      <form className="add-product-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Product Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
        />
        {file && (
          <img
            src={URL.createObjectURL(file)}
            alt="Preview"
            className="preview-image"
          />
        )}
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}

export default AddProduct;
