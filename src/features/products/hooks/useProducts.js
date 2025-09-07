import { useState, useEffect } from "react";

export const useProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();

        // replicate to have bigger catalog
        let bigCatalog = [];
        while (bigCatalog.length < 150) {
          bigCatalog = bigCatalog.concat(data);
        }
        bigCatalog = bigCatalog.slice(0, 150);

        setProducts(bigCatalog);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      }
    };
    fetchProducts();
  }, []);

  const addProduct = (p) =>
    setProducts((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: p.title,
        price: Number(p.price),
        description: p.description,
        category: p.category,
        image: p.image,
      },
    ]);

  return { products, addProduct };
};
