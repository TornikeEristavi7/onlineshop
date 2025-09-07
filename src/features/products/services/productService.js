// src/features/products/services/productService.js
export const fetchProducts = async () => {
    const res = await fetch("https://fakestoreapi.com/products");
    const data = await res.json();
  
    // Duplicate to make a bigger catalog if needed
    let bigCatalog = [];
    while (bigCatalog.length < 150) {
      bigCatalog = bigCatalog.concat(data);
    }
    return bigCatalog.slice(0, 150);
  };
  