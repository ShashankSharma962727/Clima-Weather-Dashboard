import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const ForecastChartVisualization = ({ forecastDays }) => {
  // Safety check
  if (!forecastDays || forecastDays.length === 0) {
    return null;
  }

  const chartData = forecastDays.map((item) => {
    const formattedDay = new Date(item.date).toLocaleDateString("en-US", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });

    return {
      date: formattedDay,
      min: item.day.mintemp_c,
      avg: item.day.avgtemp_c,
      max: item.day.maxtemp_c,
    };
  });

  return (
    <div className="h-64 w-full bg-[rgba(20,20,40,0.7)] flex flex-col items-center justify-center rounded-xl shadow pr-4 py-4">
      <h2 className="text-md md:text-lg font-semibold mb-3 text-center">
        3-Day Temperature Forecast (°C)
      </h2>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <XAxis dataKey="date" tick={{ fontSize: 12 }}/>
          <YAxis unit="°C" tick={{ fontSize: 12 }}/>
          <Tooltip />


          <Line
            dataKey="min"
            name="Min Temp"
            stroke="#0ea5e9"
            strokeWidth={2}
          />

          <Line
            dataKey="avg"
            name="Avg Temp"
            stroke="#22c55e"
            strokeWidth={2}
          />

          <Line
            dataKey="max"
            name="Max Temp"
            stroke="#ef4444"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ForecastChartVisualization;
