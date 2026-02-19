import { CurrentData } from "@/lib/weather-api";
import { Wind, Droplets, Gauge, Eye, Sun, Cloud, Thermometer, Navigation } from "lucide-react";
import { useUnits } from "@/hooks/use-units";

interface Props {
  current: CurrentData;
}

function uvLabel(uv: number) {
  if (uv <= 2) return "Low";
  if (uv <= 5) return "Moderate";
  if (uv <= 7) return "High";
  if (uv <= 10) return "Very High";
  return "Extreme";
}

const WeatherDetails = ({ current }: Props) => {
  const { units } = useUnits();

  const getWindValue = () => {
    return units.wind === "kmh" ? `${current.wind_kph} km/h` : `${current.wind_mph} mph`;
  };

  const getGustValue = () => {
    return units.wind === "kmh" ? `${current.gust_kph} km/h` : `${current.gust_mph} mph`;
  };

  const getPressureValue = () => {
    return units.pressure === "mb" ? `${current.pressure_mb} mb` : `${current.pressure_in} in`;
  };

  const getVisibilityValue = () => {
    return units.distance === "km" ? `${current.vis_km} km` : `${current.vis_miles} mi`;
  };

  const getTempLabel = (c: number, f: number) => {
    return units.temp === "C" ? `${Math.round(c)}°` : `${Math.round(f)}°`;
  };

  const items = [
    { icon: Wind, label: "Wind", value: getWindValue(), sub: current.wind_dir },
    { icon: Navigation, label: "Gust", value: getGustValue(), sub: `${current.wind_degree}°` },
    { icon: Droplets, label: "Humidity", value: `${current.humidity}%`, sub: `Dew ${getTempLabel(current.dewpoint_c, current.dewpoint_f)}` },
    { icon: Gauge, label: "Pressure", value: getPressureValue(), sub: units.pressure === "mb" ? `${current.pressure_in} in` : `${current.pressure_mb} mb` },
    { icon: Eye, label: "Visibility", value: getVisibilityValue(), sub: units.distance === "km" ? `${current.vis_miles} mi` : `${current.vis_km} km` },
    { icon: Sun, label: "UV Index", value: `${current.uv}`, sub: uvLabel(current.uv) },
    { icon: Cloud, label: "Cloud Cover", value: `${current.cloud}%`, sub: "" },
    { icon: Thermometer, label: "Feels Like", value: getTempLabel(current.feelslike_c, current.feelslike_f), sub: "" },
  ];
  return (
    <div className="glass p-5 fade-in fade-in-delay-2">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
        Weather Details
      </h3>
      <div className="grid grid-cols-2 gap-3">
        {items.map((item) => (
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
