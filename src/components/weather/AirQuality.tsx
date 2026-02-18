import { AirQualityData } from "@/lib/weather-api";
import { Wind } from "lucide-react";

interface Props {
  data?: AirQualityData;
}

const aqiLabels: Record<number, { label: string; color: string }> = {
  1: { label: "Good", color: "hsl(140,70%,45%)" },
  2: { label: "Moderate", color: "hsl(50,90%,50%)" },
  3: { label: "Unhealthy (Sensitive)", color: "hsl(30,90%,50%)" },
  4: { label: "Unhealthy", color: "hsl(0,75%,50%)" },
  5: { label: "Very Unhealthy", color: "hsl(280,60%,45%)" },
  6: { label: "Hazardous", color: "hsl(340,80%,30%)" },
};

const pollutants = (d: AirQualityData) => [
  { label: "PM2.5", value: d.pm2_5?.toFixed(1) ?? "-", unit: "μg/m³" },
  { label: "PM10", value: d.pm10?.toFixed(1) ?? "-", unit: "μg/m³" },
  { label: "O₃", value: d.o3?.toFixed(1) ?? "-", unit: "μg/m³" },
  { label: "NO₂", value: d.no2?.toFixed(1) ?? "-", unit: "μg/m³" },
  { label: "SO₂", value: d.so2?.toFixed(1) ?? "-", unit: "μg/m³" },
  { label: "CO", value: d.co?.toFixed(1) ?? "-", unit: "μg/m³" },
];

const AirQuality = ({ data }: Props) => {
  if (!data) return null;

  const epa = data["us-epa-index"] ?? 1;
  const info = aqiLabels[epa] ?? aqiLabels[1];

  return (
    <div className="glass p-5 fade-in fade-in-delay-3">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
        Air Quality
      </h3>
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold"
          style={{ background: info.color, color: "white" }}
        >
          {epa}
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">{info.label}</p>
          <p className="text-xs text-muted-foreground">US EPA Index</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {pollutants(data).map((p) => (
          <div key={p.label} className="glass-subtle p-2 text-center">
            <p className="text-xs text-muted-foreground">{p.label}</p>
            <p className="text-sm font-semibold text-foreground">{p.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AirQuality;
