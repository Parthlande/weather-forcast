import React, { useEffect, useContext, useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherDisplay from "./components/WeatherDisplay";
import Forecast from "./components/Forecast";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import { WeatherContext } from "./WeatherContext";
import "./App.css";

const API_KEY = "3139c95f65e23f22d82bccf95a2625ca";

const FORECAST_API = (city) =>
  `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;

function App() {
  const { weather, setWeather, forecast, setForecast, loading, setLoading, error, setError } =
    useContext(WeatherContext);

  // Track last searched city separately
  const [lastCity, setLastCity] = useState(localStorage.getItem("lastCity") || "");

  // Fetch current weather
  const fetchWeather = async (cityName, isManualSearch = true) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      if (res.ok) {
        setWeather(data);
        fetchForecast(cityName);

        // Update lastCity only for manual search
        if (isManualSearch) {
          setLastCity(cityName);
          localStorage.setItem("lastCity", cityName);
        }
      } else {
        throw new Error(data.message || "City not found");
      }
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch 5-day forecast
  const fetchForecast = async (cityName) => {
    try {
      const res = await fetch(FORECAST_API(cityName));
      const data = await res.json();
      if (res.ok) {
        // Pick one forecast per day at 12:00 PM
        const daily = data.list.filter((item) => item.dt_txt.includes("12:00:00"));
        setForecast(daily);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Load last searched city from localStorage on first render
  useEffect(() => {
    const savedCity = localStorage.getItem("lastCity");
    if (savedCity) fetchWeather(savedCity, false); // false prevents overwriting lastCity
  }, []);

  return (
    <div className="app">
      <h1>🌦 Weather App</h1>
      <SearchBar onSearch={(city) => fetchWeather(city, true)} />

      {/* Last searched city */}
      {lastCity && !loading && !error && (
        <p className="last-city">Last searched city: {lastCity}</p>
      )}

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {weather && <WeatherDisplay weather={weather} />}
      {forecast.length > 0 && <Forecast forecast={forecast} />}
    </div>
  );
}

export default App;
