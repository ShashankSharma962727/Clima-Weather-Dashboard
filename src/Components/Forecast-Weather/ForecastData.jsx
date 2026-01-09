
import ForecastDataCard from './ForecastDataCard'
import { useContext } from "react";
import { context } from "../../App";
import ForecastChartVisualizaion from './ForecastChartVisualizaion';

const ForecastData = () => {
    const {weatherData} = useContext(context);
    const forecastDays = weatherData?.forecast?.forecastday;

  return (
    <>
    <div className='flex flex-col gap-5 items-center w-full'>
        <div className=' flex flex-col md:flex-row gap-10 justify-between items-center w-full'>
          {forecastDays?.map((day, index) => (
          <ForecastDataCard key={index}
          day={day?.date}
          maxtempC={day?.day?.maxtemp_c}
          maxtempF={day?.day?.maxtemp_f} 
          mintempC={day?.day?.mintemp_c} 
          mintempF={day?.day?.mintemp_f} 
          avgtempC={day?.day?.avgtemp_c} 
          avgtempF={day?.day?.avgtemp_f}
          conditionText={day?.day?.condition?.text}
          conditionCode={day?.day?.condition?.code}
          />
        ))}
        </div>

        <ForecastChartVisualizaion forecastDays={forecastDays} />
    </div>
    </>
  )
}

export default ForecastData