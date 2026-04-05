import { useState, useEffect } from "react";
import WeatherInput from "../components/weather/WeatherInput";
import WeatherCard from "../components/weather/WeatherCard";
import { useDebounce } from "../hooks/useDebounce";
import { fetchWeatherData } from "../services/weatherService";

export default function WeatherPage() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedCity = useDebounce(city, 800);

  useEffect(() => {
    if (!debouncedCity) {
      setWeather(null);
      setError(null);
      return;
    }

    const getWeatherData = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchWeatherData(debouncedCity);
        setWeather(data);
      } catch (err: any) {
        setError(err.message);
        setWeather(null);
      } finally {
        setLoading(false);
      }
    };

    getWeatherData();
  }, [debouncedCity]);

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Weather Finder</h2>
      <WeatherInput value={city} onChange={setCity} />
      <WeatherCard data={weather} loading={loading} error={error} />
    </div>
  );
}
