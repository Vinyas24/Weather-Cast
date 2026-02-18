import { useState, useEffect, useRef } from "react";
import { Search, MapPin } from "lucide-react";
import { searchLocations, SearchResult } from "@/lib/weather-api";

interface Props {
  onSearch: (query: string) => void;
}

const WeatherSearch = ({ onSearch }: Props) => {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (input.length < 3) { setResults([]); return; }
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

  return (
    <div ref={ref} className="relative w-full md:w-72">
      <div className="glass flex items-center gap-2 px-4 py-2.5">
        <Search className="w-4 h-4 text-muted-foreground shrink-0" />
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && input) { onSearch(input); setOpen(false); } }}
          placeholder="Search city..."
          className="bg-transparent outline-none w-full text-sm text-foreground placeholder:text-muted-foreground"
        />
      </div>
      {open && (
        <div className="absolute top-full left-0 right-0 mt-2 glass-strong z-50 overflow-hidden">
          {results.map((r) => (
            <button
              key={r.id}
              onClick={() => select(r)}
              className="w-full flex items-center gap-2 px-4 py-3 text-left text-sm hover:bg-foreground/5 transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
              <span className="text-foreground">{r.name}, {r.region}, {r.country}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default WeatherSearch;
