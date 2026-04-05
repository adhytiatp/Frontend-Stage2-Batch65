type Props = {
  value: string;
  onChange: (val: string) => void;
};

export default function WeatherInput({ value, onChange }: Props) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Ketik nama kota (misal: Jakarta)..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "8px",
          border: "1px solid #555",
        }}
      />
    </div>
  );
}
