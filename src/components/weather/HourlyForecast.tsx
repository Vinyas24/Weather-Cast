import { HourData, iconUrl } from "@/lib/weather-api";
import { useUnits } from "@/hooks/use-units";

interface Props {
  hours: HourData[];
}

const HourlyForecast = ({ hours }: Props) => {
  const { units } = useUnits();
  return (
    <div className="glass p-5 mt-4 fade-in fade-in-delay-1">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
        Hourly Forecast
      </h3>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {hours.map((h, i) => {
          const time = new Date(h.time);
          const label = i === 0 ? "Now" : time.toLocaleTimeString("en-US", { hour: "numeric" });
          const temp = units.temp === "C" ? h.temp_c : h.temp_f;
          return (
            <div key={h.time_epoch} className="flex flex-col items-center gap-1.5 min-w-[60px]">
              <span className="text-xs text-muted-foreground">{label}</span>
              <img src={iconUrl(h.condition.icon)} alt={h.condition.text} className="w-10 h-10" />
              <span className="text-sm font-semibold text-foreground">{Math.round(temp)}°</span>
              {h.chance_of_rain > 0 && (
                <span className="text-[10px] text-accent">{h.chance_of_rain}%</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HourlyForecast;
