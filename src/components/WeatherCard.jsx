function WeatherCard({ weather }) {
  if (!weather) return null;

  return (
    <div className="card">
      <h2>{weather.city}</h2>

      <h3>{weather.temperature} °C</h3>

      <p>
        <strong>Humidity:</strong> {weather.humidity}%
      </p>

      <p>
        <strong>Weather:</strong> {weather.condition}
      </p>
    </div>
  );
}

export default WeatherCard;