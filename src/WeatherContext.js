// src/WeatherContext.js
import { createContext, useState } from "react";

export const WeatherContext = createContext();

export const WeatherProvider = ({ children }) => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  return (
    <WeatherContext.Provider
      value={{ weather, setWeather, forecast, setForecast, loading, setLoading, error, setError }}
    >
      {children}
    </WeatherContext.Provider>
  );
};
