import React from "react";

function WeatherDisplay({ weather }) {
  return (
    <div className="weather-card">
      <h2>{weather.name}</h2>
      <p>{weather.weather[0].main}</p>
      <p>{Math.round(weather.main.temp)}°C</p>
    </div>
  );
}

export default WeatherDisplay; // ✅ must have default export
