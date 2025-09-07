// src/components/Hero.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Hero.css";
import headphones from "../assets/headphones.jpg";
import iphone from "../assets/iphone.jpg";
import laptop from "../assets/laptop.jpg";

function Hero() {
  const navigate = useNavigate();

  return (
    <div className="hero-container">
      <div className="hero-content">
        <h1>Discover the Best Gadgets</h1>
        <p>Explore our curated collection of tech products</p>
        <button onClick={() => navigate("/products")}>Shop Now</button>
      </div>
      <div className="hero-images">
        <img src={headphones} alt="Headphones" className="hero-img img1" />
        <img src={iphone} alt="iPhone" className="hero-img img2" />
        <img src={laptop} alt="Laptop" className="hero-img img3" />
      </div>
    </div>
  );
}

export default Hero;
