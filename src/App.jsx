import { createContext, useEffect, useState } from "react";
import Header from "./Components/Header/Header";
import WeatherCard from "./Components/Weather/WeatherCard";
import LocationNotFound from "./Components/Errors/LocationNotFound";

const context = createContext();

function App() {
  const [data, setData] = useState("");
  const [weatherData, setWeatherData] = useState({});
  const [error, setError] = useState(false);


  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(onLocation, onError);

      function onLocation(position) {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        const locationString = `${lat},${lon}`;
        setData(locationString);
      }

      function onError(err) {
        console.error("Error code:", err.code, "-", err.message);
        setData("india");
      }
    } else {
      console.log("Geolocation is not supported in your browser.");
      setData("india");
    }
  }, []);


  return (
    <>
      <context.Provider value={{ data, setData, weatherData, setWeatherData, error, setError}}>
        <main className="w-full min-h-screen p-5 flex flex-col gap-5 bg-gradient-to-br from-[#0F0C29] via-[#302B63] to-[#24243E]">
          <Header />
          {error ? <LocationNotFound/> : <WeatherCard /> }
        </main>
      </context.Provider>
    </>
  );
}

export default App;
export { context };
