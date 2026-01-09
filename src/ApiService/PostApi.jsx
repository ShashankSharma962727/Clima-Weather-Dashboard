import axios from "axios"

const Api = axios.create(
    {
        baseURL: "https://api.weatherapi.com/",
    }
);

export const getWeatherData = (input) => {
    return Api.get(`v1/forecast.json?key=c464db136d1642518dc123546260301&q=${input}&days=3`);
}
