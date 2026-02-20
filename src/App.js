import React, { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const handleSearch = async () => {
    if (!city.trim()) {
      alert("Please enter a city name");
      return;
    }

    const apiKey = "b3404aba79a75767ac7169a275c28eb5";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      console.log("API Response:", data);

      if (data.cod === 200) {
        setWeather({
          name: data.name,
          temp: data.main.temp,
          description: data.weather?.[0]?.main || "Not available",
        });
      } else {
        alert("City not found");
        setWeather(null);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Error fetching weather");
    }
  };

  return (
    <div>
      <h1>Weather App</h1>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>

      {weather && (
        <div>
          <h2>{weather.name}</h2>
          <p>Temperature: {weather.temp}°C</p>
          <p>Condition: {weather.description}</p>
        </div>
      )}
    </div>
  );
}

export default App;

