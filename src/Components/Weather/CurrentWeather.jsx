import cloud from '../../assets/WeatherIcons/sun.png'
import cloudMoon from '../../assets/WeatherIcons/sun.png'
import cloudSun from '../../assets/WeatherIcons/sun.png'
import fogg from '../../assets/WeatherIcons/sun.png'
import sun from '../../assets/WeatherIcons/sun.png'
import moon from '../../assets/WeatherIcons/sun.png'
import rain from '../../assets/WeatherIcons/sun.png'
import snow from '../../assets/WeatherIcons/sun.png'
import thunderstorm from '../../assets/WeatherIcons/sun.png'
import { IoLocationOutline } from "react-icons/io5";

const CurrentWeather = ({ data }) => {
  const iconsCondition = (code, isDay) => {
    const day = isDay === 1;

    if (code === 1000) return day ? sun : moon;
    else if (code === 1003) return day ? cloudSun : cloudMoon;
    else if ([1006, 1009].includes(code)) return cloud;
    else if ([1030, 1135, 1147].includes(code)) return fogg;
    else if (
      [
        1150, 1153, 1168, 1171, 1180, 1183, 1186, 1189, 1192, 1195, 1198, 1201,
        1240, 1243, 1246,
      ].includes(code)
    )
      return rain;
    else if (
      [
        1066, 1114, 1117, 1210, 1213, 1216, 1219, 1222, 1225, 1255, 1258,
      ].includes(code)
    )
      return snow;
    else if ([1087, 1273, 1276, 1279, 1282].includes(code)) return thunderstorm;
    else return cloud;
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row items-center justify-between gap-5">
        <img
          src={iconsCondition(
            data?.current?.condition?.code,
            data?.current?.is_day
          )}
          alt={data?.current?.condition?.text}
          className="w-36 h-36"
        />
        <div>
          <h1 className="text-7xl font-bold text-[#cfd7df] tracking-tight">
            {data?.current?.temp_c}°
          </h1>
          <p className="text-xl text-[#cfd7df]">
            Feels like {data?.current?.feelslike_c}°C
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <p className="text-2xl text-center md:text-start font-medium text-[#cfd7df]">
          {data?.current?.condition?.text}
        </p>

        <p className="text-xl text-[#cfd7df]/80 flex gap-1 items-center">
          <IoLocationOutline/>{data?.location?.name}, {data?.location?.region},{" "}
          {data?.location?.country}
        </p>
      </div>
    </div>
  );
};

export default CurrentWeather;
