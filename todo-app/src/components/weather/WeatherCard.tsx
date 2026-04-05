type Props = {
  data: any;
  loading: boolean;
  error: string | null;
};

export default function WeatherCard({ data, loading, error }: Props) {
  if (loading) return <p>⏳ Sedang memuat cuaca...</p>;
  if (error) return <p style={{ color: "#ff4d4d" }}>⚠️ {error}</p>;
  if (!data) return <p>Silahkan masukkan nama kota.</p>;

  return (
    <div
      className="card"
      style={{ border: "1px solid #646cff", padding: "20px" }}>
      <h3>{data.name}</h3>
      <h1>{Math.round(data.main.temp)}°C</h1>
      <p>{data.weather[0].description}</p>
      <small>Kelembapan: {data.main.humidity}%</small>
    </div>
  );
}
