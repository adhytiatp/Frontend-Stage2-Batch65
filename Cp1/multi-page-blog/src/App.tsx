import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import PostDetail from "./pages/PostDetail";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Route Induk (Nested Routing) menggunakan Layout */}
        <Route path="/" element={<Layout />}>
          {/* Index Route (Halaman Home) */}
          <Route index element={<Home />} />

          {/* Halaman About */}
          <Route path="about" element={<About />} />

          {/* Dynamic Route: :id akan diganti dengan ID artikel spesifik */}
          <Route path="post/:id" element={<PostDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
