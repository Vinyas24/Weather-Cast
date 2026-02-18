import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getWeatherForecast } from "@/lib/weather-api";
import ThemeToggle from "@/components/ThemeToggle";
import WeatherSearch from "@/components/weather/WeatherSearch";
import CurrentWeather from "@/components/weather/CurrentWeather";
import HourlyForecast from "@/components/weather/HourlyForecast";
import DailyForecast from "@/components/weather/DailyForecast";
import WeatherDetails from "@/components/weather/WeatherDetails";
import AirQuality from "@/components/weather/AirQuality";
import Astronomy from "@/components/weather/Astronomy";
import { CloudSun } from "lucide-react";

const Index = () => {
  const [query, setQuery] = useState("auto:ip");

  const { data, isLoading, error } = useQuery({
    queryKey: ["weather", query],
    queryFn: () => getWeatherForecast(query),
    retry: 1,
    staleTime: 5 * 60 * 1000,
  });

  const upcomingHours = data
    ? data.forecast.forecastday
        .flatMap((d) => d.hour)
        .filter((h) => h.time_epoch >= data.location.localtime_epoch)
        .slice(0, 24)
    : [];

  return (
    <div className="weather-bg">
      <div className="max-w-5xl mx-auto px-4 py-6 md:px-6 md:py-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <CloudSun className="w-7 h-7 text-primary" />
            <h1 className="text-xl font-bold text-foreground">Weather Forecast</h1>
          </div>
          <div className="flex items-center gap-3">
            <WeatherSearch onSearch={setQuery} />
            <ThemeToggle />
          </div>
        </header>

        {/* Loading */}
        {isLoading && (
          <div className="flex items-center justify-center py-32">
            <div className="glass-strong p-8 text-center">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">Loading weather data...</p>
            </div>
          </div>
        )}

        {/* Error */}
        {error && !isLoading && (
          <div className="flex items-center justify-center py-32">
            <div className="glass-strong p-8 text-center max-w-sm">
              <p className="text-sm text-destructive mb-2">Failed to load weather data</p>
              <p className="text-xs text-muted-foreground">Try searching for a different city.</p>
            </div>
          </div>
        )}

        {/* Content */}
        {data && (
          <div className="space-y-4">
            <CurrentWeather location={data.location} current={data.current} today={data.forecast.forecastday[0]} />
            <HourlyForecast hours={upcomingHours} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <WeatherDetails current={data.current} />
              <AirQuality data={data.current.air_quality} />
              <Astronomy astro={data.forecast.forecastday[0].astro} />
            </div>
            <DailyForecast days={data.forecast.forecastday} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
