import { CurrentData } from "@/lib/weather-api";
import { Wind, Droplets, Gauge, Eye, Sun, Cloud, Thermometer, Navigation } from "lucide-react";

interface Props {
  current: CurrentData;
}

const items = (c: CurrentData) => [
  { icon: Wind, label: "Wind", value: `${c.wind_kph} km/h`, sub: c.wind_dir },
  { icon: Navigation, label: "Gust", value: `${c.gust_kph} km/h`, sub: `${c.wind_degree}°` },
  { icon: Droplets, label: "Humidity", value: `${c.humidity}%`, sub: `Dew ${Math.round(c.dewpoint_c)}°` },
  { icon: Gauge, label: "Pressure", value: `${c.pressure_mb} mb`, sub: `${c.pressure_in} in` },
  { icon: Eye, label: "Visibility", value: `${c.vis_km} km`, sub: `${c.vis_miles} mi` },
  { icon: Sun, label: "UV Index", value: `${c.uv}`, sub: uvLabel(c.uv) },
  { icon: Cloud, label: "Cloud Cover", value: `${c.cloud}%`, sub: "" },
  { icon: Thermometer, label: "Feels Like", value: `${Math.round(c.feelslike_c)}°`, sub: "" },
];

function uvLabel(uv: number) {
  if (uv <= 2) return "Low";
  if (uv <= 5) return "Moderate";
  if (uv <= 7) return "High";
  if (uv <= 10) return "Very High";
  return "Extreme";
}

const WeatherDetails = ({ current }: Props) => {
  return (
    <div className="glass p-5 fade-in fade-in-delay-2">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
        Weather Details
      </h3>
      <div className="grid grid-cols-2 gap-3">
        {items(current).map((item) => (
          <div key={item.label} className="glass-subtle p-3 flex items-start gap-3">
            <item.icon className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">{item.label}</p>
              <p className="text-sm font-semibold text-foreground">{item.value}</p>
              {item.sub && <p className="text-xs text-muted-foreground">{item.sub}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherDetails;
