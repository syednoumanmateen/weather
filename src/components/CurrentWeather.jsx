import { getWeatherInfo } from "../utils/weather";
import AtmosphericCard from "./AtmosphericCard";

const CurrentWeather = ({ weather }) => {
  const weatherInfo = getWeatherInfo(weather.weatherCode);

  return (
    <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 shadow-lg mb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">{weather.city}</h2>

          <p className="text-blue-100">{weather.country}</p>
        </div>
        <div className="text-right">
          <div className="text-4xl font-bold text-white">
            {weather.temperature}°
          </div>
          <div className="text-blue-100 text-right">
            {weather.minTemp}°/{weather.maxTemp}°
          </div>
        </div>
      </div>

      <div className="flex justify-between mb-6">
        <div className="flex items-center space-x-3">
          <span className="text-3xl">{weatherInfo.icon}</span>
          <span className="text-white font-medium">{weatherInfo.label}</span>
        </div>
        <div className="text-blue-100">Feels like {weather.feelsLike}°</div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <AtmosphericCard
          icon="💧"
          label="Humidity"
          value={weather.humidity}
          metric="%"
        />

        <AtmosphericCard
          icon="🌬️"
          label="Wind Speed"
          value={weather.windSpeed}
          metric="km/h"
        />
      </div>
    </div>
  );
};

export default CurrentWeather;
