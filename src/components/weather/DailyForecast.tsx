import { ForecastDayData, iconUrl } from "@/lib/weather-api";
import { Droplets } from "lucide-react";
import { useUnits } from "@/hooks/use-units";

interface Props {
  days: ForecastDayData[];
}

const DailyForecast = ({ days }: Props) => {
  const { units } = useUnits();
  return (
    <div className="glass p-5 mt-4 fade-in fade-in-delay-4">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
        3-Day Forecast
      </h3>
      <div className="space-y-3">
        {days.map((day, i) => {
          const d = new Date(day.date + "T00:00:00");
          const label = i === 0 ? "Today" : d.toLocaleDateString("en-US", { weekday: "short" });

          const maxTemp = units.temp === "C" ? day.day.maxtemp_c : day.day.maxtemp_f;
          const minTemp = units.temp === "C" ? day.day.mintemp_c : day.day.mintemp_f;

          return (
            <div key={day.date} className="flex items-center gap-4">
              <span className="text-sm font-medium text-foreground w-14">{label}</span>
              <img src={iconUrl(day.day.condition.icon)} alt={day.day.condition.text} className="w-10 h-10" />
              <span className="text-xs text-muted-foreground flex-1 hidden sm:block truncate">
                {day.day.condition.text}
              </span>
              {day.day.daily_chance_of_rain > 0 && (
                <div className="flex items-center gap-1 text-xs text-accent w-12">
                  <Droplets className="w-3 h-3" />
                  {day.day.daily_chance_of_rain}%
                </div>
              )}
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">{Math.round(minTemp)}°</span>
                <div className="w-20 h-1.5 rounded-full bg-foreground/10 relative overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{
                      width: "100%",
                      background: `linear-gradient(90deg, hsl(200,85%,55%), hsl(35,95%,55%))`,
                    }}
                  />
                </div>
                <span className="text-foreground font-medium">{Math.round(maxTemp)}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DailyForecast;
