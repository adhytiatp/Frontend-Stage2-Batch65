import React, { useEffect, useState } from "react";
import ProductCard from "../components/productCard";
import type { Product } from "../types/product";
import { fetchProductsFromAPI } from "../utils/productService";

const ProductListPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [cartCount, setCartCount] = useState<number>(0);

  const handleUpdateCart = (amount: number) => {
    setCartCount((prev) => prev + amount);
  };

  useEffect(() => {
    const getAllProducts = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // Memanggil API tanpa filter untuk menampilkan semua barang
        const data = await fetchProductsFromAPI("");
        setProducts(data);
      } catch (err: any) {
        setError(err.message || "Gagal memuat produk");
      } finally {
        setIsLoading(false);
      }
    };
    getAllProducts();
  }, []); // Hanya jalan sekali saat mount

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={{ margin: 0 }}>Tech Store</h1>
        <div style={styles.cartBadge}>🛒 Cart: {cartCount}</div>
      </header>

      {isLoading && <p>⏳ Memuat semua produk...</p>}
      {error && <p style={{ color: "red" }}>❌ {error}</p>}

      <div style={styles.grid}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            price={product.price}
            image={
              product.image || "https://placehold.co/200x200?text=No+Image"
            }
            onToggleCart={handleUpdateCart}
          />
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "2rem",
    maxWidth: "1000px",
    margin: "0 auto",
    fontFamily: "sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "2rem",
    borderBottom: "2px solid #eee",
    paddingBottom: "1rem",
  },
  cartBadge: {
    backgroundColor: "#f8f9fa",
    padding: "10px 20px",
    borderRadius: "30px",
    border: "1px solid #ddd",
    fontWeight: "bold",
  },
  grid: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap" as const,
    justifyContent: "center",
  },
};

export default ProductListPage;
