import React, { useState } from "react";
import ProductCard from "../components/productCard";
import type { Product } from "../types/product";

const ProductListPage: React.FC = () => {
  const [cartCount, setCartCount] = useState<number>(0);

  const products: Product[] = [
    {
      id: 1,
      name: "Logitech G Pro",
      price: 1500000,
      image: "https://placehold.co/200",
    },
    {
      id: 2,
      name: "Keychron K2",
      price: 1200000,
      image: "https://placehold.co/200",
    },
    {
      id: 3,
      name: "Sony WH-1000XM5",
      price: 4500000,
      image: "https://placehold.co/200",
    },
  ];

  const handleUpdateCart = (amount: number) => {
    setCartCount((prev) => prev + amount);
  };

  return (
    <main style={{ padding: "2rem" }}>
      <header style={styles.header}>
        <h1>Tech Store</h1>
        <div style={styles.cartBadge}>
          🛒 Cart: <strong>{cartCount}</strong>
        </div>
      </header>

      <div style={styles.grid}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            {...product}
            onToggleCart={handleUpdateCart}
          />
        ))}
      </div>
    </main>
  );
};

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "2rem",
    borderBottom: "2px solid #f0f0f0",
    paddingBottom: "1rem",
  },
  cartBadge: {
    padding: "8px 16px",
    backgroundColor: "#f8f9fa",
    borderRadius: "20px",
    border: "1px solid #ddd",
  },
  grid: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap" as const,
  },
};

export default ProductListPage;
