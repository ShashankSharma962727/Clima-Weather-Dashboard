import { useContext, useEffect, useState } from "react";
import { getWeatherData } from "../../ApiService/PostApi";
import { context } from "../../App";
import { FaDroplet } from "react-icons/fa6";
import { MdOutlineVisibility } from "react-icons/md";
import { FaWind } from "react-icons/fa";
import { FaThermometerQuarter } from "react-icons/fa";
import ForecastData from "../Forecast-Weather/ForecastData";
import Loader from "../Loader/Loader";
import CurrentWeather from "./CurrentWeather";
import OthersCard from "./OthersCard";

const WeatherCard = () => {
  const { setError, data, weatherData, setWeatherData } = useContext(context);
  const [loading, setLoading] = useState(false);

 useEffect(() => {
  if (!data) return;

  const fetchWeatherData = async () => {
    try {
      setLoading(true);
      const res = await getWeatherData(data);
      setWeatherData(res.data);
      setError(false);
    } catch (error) {
      console.log(error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  fetchWeatherData();
}, [data, setWeatherData]);

  if(loading) return <Loader/>
  

  return (
    <>
      <main className="w-full grow flex flex-col xl:flex-row items-center justify-center py-5 gap-5 border text-[#cfd7df] border-[rgba(124,58,237,0.4)] rounded-3xl ">

        {/*Current weather*/}
        <div id="currentData" className="px-10 w-100 md:w-120 max-w-130 mt-5 lg:mt-0">
          <h1 className="text-3xl text-center md:text-start font-semibold text-[#cfd7df]">
            Current Weather
          </h1>
          <div
            className="mt-3 flex flex-col items-center w-full rounded-3xl px-6 py-3 bg-[rgba(20,20,40,0.7)]"
          >
            <p className="w-[70%] mb-3 rounded-md bg-white/5 px-3 py-1 text-lg font-semibold text-gray-300 text-center">{new Date().toDateString()}</p>
            <CurrentWeather data={weatherData} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
              <OthersCard
                name={"Wind"}
                value={weatherData?.current?.wind_mph}
                unit={"mph"}
                icon={<FaWind />}
              />
              <OthersCard
                name={"Humidity"}
                value={weatherData?.current?.humidity}
                unit={"%"}
                icon={<FaDroplet />}
              />
              <OthersCard
                name={"Visibility"}
                value={weatherData?.current?.vis_km}
                unit={"km"}
                icon={<MdOutlineVisibility />}
              />
              <OthersCard
                name={"Pressure"}
                value={weatherData?.current?.pressure_in}
                unit={"in"}
                icon={<FaThermometerQuarter />}
              />
            </div>
          </div>
        </div>


        {/*Forecast weather*/}
        <div id="forecastData" className="px-10 w-full lg:w-200 mt-5  lg:mt-0">
          <h1 className="text-3xl text-center md:text-start text-[#cfd7df] font-semibold">
            Forecast Weather
          </h1>
          <div className="mt-3">
            <ForecastData />
          </div>
        </div>
      </main>
    </>
  );
};

export default WeatherCard;
