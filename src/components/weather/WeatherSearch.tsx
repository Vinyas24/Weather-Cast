import { useState, useEffect, useRef } from "react";
import { Search, MapPin, LocateFixed, Loader2 } from "lucide-react";
import { searchLocations, SearchResult } from "@/lib/weather-api";
import { toast } from "sonner";

interface Props {
  onSearch: (query: string) => void;
}

const WeatherSearch = ({ onSearch }: Props) => {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [open, setOpen] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (input.length < 3) {
      setResults([]);
      return;
    }
    const t = setTimeout(async () => {
      const data = await searchLocations(input);
      setResults(data);
      setOpen(data.length > 0);
    }, 300);
    return () => clearTimeout(t);
  }, [input]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const select = (r: SearchResult) => {
    onSearch(`${r.name}, ${r.country}`);
    setInput(r.name);
    setOpen(false);
  };

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        onSearch(`${latitude},${longitude}`);
        setInput("");
        setOpen(false);
        setIsLocating(false);
        toast.success("Location updated");
      },
      (error) => {
        setIsLocating(false);
        console.error("Geolocation error:", error);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            toast.error("Location permission denied");
            break;
          case error.POSITION_UNAVAILABLE:
            toast.error("Location information is unavailable");
            break;
          case error.TIMEOUT:
            toast.error("Location request timed out");
            break;
          default:
            toast.error("An unknown error occurred while getting location");
        }
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <div ref={ref} className="relative w-full md:w-80 flex gap-2">
      <div className="glass flex items-center gap-2 px-4 py-2.5 w-full">
        <Search className="w-4 h-4 text-muted-foreground shrink-0" />
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && input) {
              onSearch(input);
              setOpen(false);
            }
          }}
          placeholder="Search city..."
          className="bg-transparent outline-none w-full text-sm text-foreground placeholder:text-muted-foreground"
        />
      </div>

      <button
        onClick={handleGetCurrentLocation}
        disabled={isLocating}
        className="glass p-2.5 hover:bg-foreground/5 transition-colors disabled:opacity-50"
        title="Use current location"
      >
        {isLocating ? (
          <Loader2 className="w-4 h-4 text-primary animate-spin" />
        ) : (
          <LocateFixed className="w-4 h-4 text-primary" />
        )}
      </button>

      {open && (
        <div className="absolute top-full left-0 right-0 mt-2 glass-strong z-50 overflow-hidden">
          {results.map((r) => (
            <button
              key={r.id}
              onClick={() => select(r)}
              className="w-full flex items-center gap-2 px-4 py-3 text-left text-sm hover:bg-foreground/5 transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
              <span className="text-foreground">
                {r.name}, {r.region}, {r.country}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default WeatherSearch;
