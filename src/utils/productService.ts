const BASE_URL = "http://localhost:3000/api/products";

export const fetchProductsFromAPI = async (searchQuery: string = "") => {
  try {
    const response = await fetch(`${BASE_URL}?limit=20`);

    if (!response.ok) {
      throw new Error("Gagal mengambil data dari server lokal");
    }

    const result = await response.json();

    return result.data.filter((p: any) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  } catch (error) {
    console.error("Error Fetching:", error);
    throw error;
  }
};
