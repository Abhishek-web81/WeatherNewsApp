// services/weatherservice.ts
import axios from "axios";

const API_KEY = "15b824f0368c62e6d9eccd7e0918ebda";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export async function getWeather(lat: number, lon: number, unit: "metric" | "imperial") {
  try {
    const { data } = await axios.get(BASE_URL, {
      params: {
        lat,
        lon,
        units: unit, // ✅ metric (°C) or imperial (°F)
        appid: API_KEY,
      },
    });

    return {
      name: data.name,
      main: { temp: data.main.temp },
      weather: data.weather,
    };
  } catch (error) {
    console.error("Weather API error:", error);
    return null;
  }
}
