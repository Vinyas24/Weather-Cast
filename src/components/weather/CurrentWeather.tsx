import { LocationData, CurrentData, ForecastDayData, iconUrl } from "@/lib/weather-api";
import { MapPin, Droplets } from "lucide-react";
import { useUnits } from "@/hooks/use-units";

interface Props {
  location: LocationData;
  current: CurrentData;
  today: ForecastDayData;
}

const CurrentWeather = ({ location, current, today }: Props) => {
  const { units } = useUnits();
  const localDate = new Date(location.localtime);
  const dateStr = localDate.toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric",
  });
  const timeStr = localDate.toLocaleTimeString("en-US", {
    hour: "2-digit", minute: "2-digit",
  });

  const temp = units.temp === "C" ? current.temp_c : current.temp_f;
  const feelsLike = units.temp === "C" ? current.feelslike_c : current.feelslike_f;
  const maxTemp = units.temp === "C" ? today.day.maxtemp_c : today.day.maxtemp_f;
  const minTemp = units.temp === "C" ? today.day.mintemp_c : today.day.mintemp_f;

  return (
    <div className="glass-strong p-6 md:p-8 fade-in">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <MapPin className="w-4 h-4 text-primary" />
            <span>{location.name}, {location.country}</span>
          </div>
          <p className="text-sm text-muted-foreground">{dateStr} · {timeStr}</p>
          <div className="flex items-end gap-2 mt-2">
            <span className="text-7xl md:text-8xl font-bold text-foreground leading-none tracking-tighter">
              {Math.round(temp)}°
            </span>
            <span className="text-lg text-muted-foreground mb-3">{units.temp}</span>
          </div>
          <p className="text-base text-muted-foreground">
            Feels like {Math.round(feelsLike)}° · H:{Math.round(maxTemp)}° L:{Math.round(minTemp)}°
          </p>
        </div>
        <div className="flex flex-col items-center gap-1">
          <img
            src={iconUrl(current.condition.icon)}
            alt={current.condition.text}
            className="w-28 h-28 md:w-36 md:h-36 drop-shadow-lg"
          />
          <span className="text-base font-medium text-foreground">{current.condition.text}</span>
          {today.day.daily_chance_of_rain > 0 && (
            <div className="flex items-center gap-1 text-sm text-accent">
              <Droplets className="w-3.5 h-3.5" />
              <span>{today.day.daily_chance_of_rain}% rain</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
