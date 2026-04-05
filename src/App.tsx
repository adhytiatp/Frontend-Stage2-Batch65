import React from "react";
import ProductListPage from "./pages/productListPage";
import SearchProductPage from "./pages/searchProductPage";

const App: React.FC = () => {
  return (
    <div className="App">
      <SearchProductPage />
      <ProductListPage />
    </div>
  );
};

export default App;
