import React from "react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchInput: React.FC<SearchInputProps> = ({ value, onChange }) => {
  return (
    <div style={styles.container}>
      <div style={styles.inputWrapper}>
        <span style={styles.icon}>🔍</span>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Cari produk favoritmu..."
          style={styles.input}
        />
        {value && (
          <button
            onClick={() => onChange("")}
            style={styles.clearButton}
            title="Bersihkan pencarian">
            ✕
          </button>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    marginBottom: "24px",
    width: "100%",
  },
  inputWrapper: {
    position: "relative" as const,
    display: "flex",
    alignItems: "center",
  },
  icon: {
    position: "absolute" as const,
    left: "12px",
    fontSize: "18px",
  },
  input: {
    width: "100%",
    padding: "12px 40px 12px 40px",
    fontSize: "16px",
    borderRadius: "10px",
    border: "2px solid #e0e0e0",
    outline: "none",
    transition: "border-color 0.3s ease",
    boxSizing: "border-box" as const,
  },
  clearButton: {
    position: "absolute" as const,
    right: "12px",
    background: "none",
    border: "none",
    color: "#999",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold" as const,
  },
};

export default SearchInput;
