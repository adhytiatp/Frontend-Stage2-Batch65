export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: {
    rate: number;
    count: number;
  };
};

const API_BASE_URL = "https://fakestoreapi.com";

export async function fetchProducts() {
  const response = await fetch(`${API_BASE_URL}/products`);

  if (!response.ok) {
    throw new Error("Gagal mengambil data produk.");
  }

  return (await response.json()) as Product[];
}
