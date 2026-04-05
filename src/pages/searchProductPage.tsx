import React, { useState, useEffect } from "react";
import SearchInput from "../components/productSearch";
import ProductCard from "../components/productCard";
import { useDebounce } from "../hooks/useDebounce";
import type { Product } from "../types/product";
import { fetchProductsFromAPI } from "../utils/productService";

const SearchProductPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    const searchProducts = async () => {
      // Jika input kosong, jangan tampilkan apa-apa (khusus search page)
      if (!debouncedSearchTerm.trim()) {
        setProducts([]);
        return;
      }

      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchProductsFromAPI(debouncedSearchTerm);
        setProducts(data);
      } catch (err: any) {
        setError(err.message || "Gagal mencari produk");
      } finally {
        setIsLoading(false);
      }
    };
    searchProducts();
  }, [debouncedSearchTerm]);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Pencarian Produk</h2>
      <SearchInput value={searchTerm} onChange={setSearchTerm} />

      {isLoading && <p>🔍 Mencari...</p>}

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "20px",
        }}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            price={product.price}
            image={
              product.image || "https://placehold.co/200x200?text=No+Image"
            }
            onToggleCart={(amount) => console.log(amount)} // Logika cart terpisah
          />
        ))}
      </div>
    </div>
  );
};

export default SearchProductPage;
