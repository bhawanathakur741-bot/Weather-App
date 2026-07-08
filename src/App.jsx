import { useState } from "react";
import axios from "axios";
import "./App.css";
import WeatherCard from "./components/WeatherCard";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const weatherCodes = {
    0: "Clear Sky",
    1: "Mainly Clear",
    2: "Partly Cloudy",
    3: "Cloudy",
    45: "Fog",
    48: "Fog",
    51: "Light Drizzle",
    53: "Drizzle",
    55: "Heavy Drizzle",
    61: "Light Rain",
    63: "Rain",
    65: "Heavy Rain",
    71: "Snow",
    80: "Rain Showers",
    95: "Thunderstorm",
  };

  const getWeather = async () => {
    if (!city.trim()) return;

    try {
      // Get city coordinates
      const geo = await axios.get(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
      );

      if (!geo.data.results || geo.data.results.length === 0) {
        alert("City not found");
        return;
      }

      const location = geo.data.results[0];

      // Get weather
      const weatherResponse = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,weather_code`
      );

      const current = weatherResponse.data.current;

      setWeather({
        city: location.name,
        temperature: current.temperature_2m,
        humidity: current.relative_humidity_2m,
        condition:
          weatherCodes[current.weather_code] || "Unknown Weather",
      });
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
  };

  return (
    <div className="container">
      <h1>Weather App</h1>

      <input
        type="text"
        placeholder="Enter City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Search</button>

      {weather && <WeatherCard weather={weather} />}
    </div>
  );
}

export default App;