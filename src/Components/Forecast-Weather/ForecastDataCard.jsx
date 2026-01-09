import sun from "../../assets/WeatherIcons/sun.png";
import cloud from "../../assets/WeatherIcons/cloud.png";
import cloudSun from "../../assets/WeatherIcons/cloudSun.png";
import fogg from "../../assets/WeatherIcons/foggy.png";
import rain from "../../assets/WeatherIcons/rain.png";
import snow from "../../assets/WeatherIcons/snow.png";
import thunderstorm from "../../assets/WeatherIcons/thunderstorm.png";
import { useContext } from "react";
import { context } from "../../App";

const ForecastDataCard = ({
  day,
  conditionCode,
  conditionText,
  maxtempC,
  maxtempF,
  mintempC,
  mintempF,
  avgtempC,
  avgtempF,
}) => {
  const iconsCondition = (code) => {
    if (code === 1000) {
      return sun;
    } else if (code === 1003) {
      return cloudSun;
    } else if ([1006, 1009].includes(code)) {
      return cloud;
    } else if ([1030, 1135, 1147].includes(code)) {
      return fogg;
    } else if (
      [
        1150, 1153, 1168, 1171, 1180, 1183, 1186, 1189, 1192, 1195, 1198, 1201,
        1240, 1243, 1246,
      ].includes(code)
    ) {
      return rain;
    } else if (
      [
        1066, 1114, 1117, 1210, 1213, 1216, 1219, 1222, 1225, 1255, 1258,
      ].includes(code)
    ) {
      return snow;
    } else if ([1087, 1273, 1276, 1279, 1282].includes(code)) {
      return thunderstorm;
    } else {
      return cloud;
    }
  };

  const formattedDay = new Date(day).toLocaleDateString("en-US", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  return (
    <>
      <div className="rounded-2xl flex flex-col items-center py-3 bg-[rgba(20,20,40,0.7)] w-full max-w-60 ">
        <div className="mb-3 rounded-md bg-white/5 px-3 py-1 text-lg font-semibold text-gray-300 text-center">
          {formattedDay}
        </div>

        <div id="data" className="flex flex-col gap-1 items-center">
          <figure className="w-20">
            <img
              src={iconsCondition(conditionCode)}
              alt={conditionText}
              className="w-full h-full object-cover"
            />
          </figure>

          <div className="flex flex-col items-center font-semibold">
            <p className="text-2xl">{conditionText.length > 12 ? conditionText.slice(0,12) +"..." : conditionText}</p>
            <p>{avgtempC}°C</p>
            <p>
              {mintempC}°C / {maxtempC}°C
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ForecastDataCard;
