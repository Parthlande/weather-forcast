import React from "react";
import "./Forecast.css"; // optional CSS

function Forecast({ forecast }) {
  return (
    <div className="forecast-container">
      {forecast.map((item) => (
        <div key={item.dt} className="forecast-card">
          <p>{new Date(item.dt_txt).toLocaleDateString()}</p>
          <p>{item.weather[0].main}</p>
          <p>{Math.round(item.main.temp)}°C</p>
        </div>
      ))}
    </div>
  );
}

export default Forecast;
