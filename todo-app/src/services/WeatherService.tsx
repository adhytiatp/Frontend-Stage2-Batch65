const API_KEY = "d0f32082a811e57e3338b34557009d08";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export const fetchWeatherData = async (city: string) => {
  const response = await fetch(
    `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`,
  );

  if (!response.ok) {
    throw new Error("Kota tidak ditemukan atau masalah jaringan");
  }

  return response.json();
};
