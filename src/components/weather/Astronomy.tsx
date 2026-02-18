import { AstroData } from "@/lib/weather-api";
import { Sunrise, Sunset, Moon, MoonStar } from "lucide-react";

interface Props {
  astro: AstroData;
}

const Astronomy = ({ astro }: Props) => {
  return (
    <div className="glass p-5 fade-in fade-in-delay-3">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
        Sun & Moon
      </h3>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-subtle p-3 flex items-center gap-3">
            <Sunrise className="w-5 h-5 text-primary shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Sunrise</p>
              <p className="text-sm font-semibold text-foreground">{astro.sunrise}</p>
            </div>
          </div>
          <div className="glass-subtle p-3 flex items-center gap-3">
            <Sunset className="w-5 h-5 text-primary shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Sunset</p>
              <p className="text-sm font-semibold text-foreground">{astro.sunset}</p>
            </div>
          </div>
          <div className="glass-subtle p-3 flex items-center gap-3">
            <Moon className="w-5 h-5 text-accent shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Moonrise</p>
              <p className="text-sm font-semibold text-foreground">{astro.moonrise || "—"}</p>
            </div>
          </div>
          <div className="glass-subtle p-3 flex items-center gap-3">
            <MoonStar className="w-5 h-5 text-accent shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Moonset</p>
              <p className="text-sm font-semibold text-foreground">{astro.moonset || "—"}</p>
            </div>
          </div>
        </div>
        <div className="glass-subtle p-3">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs text-muted-foreground">Moon Phase</p>
              <p className="text-sm font-semibold text-foreground">{astro.moon_phase}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Illumination</p>
              <p className="text-sm font-semibold text-foreground">{astro.moon_illumination}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Astronomy;
