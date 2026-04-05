import React, { useState } from "react";
import { formatIDR } from "../utils/formatter";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  stock?: number;
  description?: string;
  onToggleCart: (amount: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  name,
  price,
  image,
  onToggleCart,
}) => {
  const [isAdded, setIsAdded] = useState<boolean>(false);

  const handleToggle = () => {
    const amount = isAdded ? -1 : 1;
    onToggleCart(amount);
    setIsAdded(!isAdded);
  };

  return (
    <div style={styles.card}>
      <img src={image} alt={name} style={styles.image} />
      <h3 style={styles.title}>{name}</h3>
      <p style={styles.price}>{formatIDR(price)}</p>
      <button
        onClick={handleToggle}
        style={{
          ...styles.button,
          backgroundColor: isAdded ? "#2ecc71" : "#3498db",
        }}>
        {isAdded ? "✓ Added" : "Add to Cart"}
      </button>
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #eee",
    borderRadius: "12px",
    padding: "16px",
    width: "200px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
    textAlign: "center" as const,
  },
  image: { width: "100%", borderRadius: "8px", marginBottom: "12px" },
  title: { fontSize: "1rem", marginBottom: "8px" },
  price: { fontWeight: "bold", color: "#555", marginBottom: "16px" },
  button: {
    width: "100%",
    padding: "10px",
    border: "none",
    borderRadius: "6px",
    color: "white",
    fontWeight: "bold" as const,
    cursor: "pointer",
    transition: "0.3s",
  },
};

export default ProductCard;
