import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getMarineWeather, WeatherApiError } from "@/lib/weather-api";
import Header from "@/components/Header";
import { Waves, Droplet, Thermometer, Wind } from "lucide-react";

const Marine = () => {
    const [query, setQuery] = useState("auto:ip");

    const { data, isLoading, error } = useQuery({
        queryKey: ["weather-marine", query],
        queryFn: () => getMarineWeather(query),
        retry: 1,
        staleTime: 5 * 60 * 1000,
    });

    const currentMarine = data?.forecast.forecastday[0].hour[new Date().getHours()];

    const isLimitError = error instanceof WeatherApiError && [2007, 2008, 2009].includes(error.code || 0);

    return (
        <div className="weather-bg min-h-screen">
            <div className="max-w-5xl mx-auto px-4 py-6 md:px-6 md:py-8">
                <Header
                    onSearch={setQuery}
                    title="Marine Weather"
                    icon={<Waves className="w-7 h-7 text-primary" />}
                />

                {isLoading && (
                    <div className="flex items-center justify-center py-32">
                        <div className="glass-strong p-8 text-center">
                            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                            <p className="text-sm text-muted-foreground">Loading marine data...</p>
                        </div>
                    </div>
                )}

                {error && !isLoading && (
                    <div className="flex items-center justify-center py-32">
                        <div className="glass-strong p-8 text-center max-w-sm">
                            <p className="text-sm text-destructive mb-2">
                                {isLimitError ? "API Limit Exceeded" : "Failed to load marine data"}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {isLimitError
                                    ? "The monthly API quota has been reached. Please try again later."
                                    : 'Try a coastal city like "London" or "Mumbai".'}
                            </p>
                        </div>
                    </div>
                )}

                {data && currentMarine && (
                    <div className="space-y-6">
                        <div className="glass-strong p-6 md:p-8">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-foreground">{data.location.name}</h2>
                                    <p className="text-muted-foreground">{data.location.region}, {data.location.country}</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-center">
                                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Water Temp</p>
                                        <p className="text-2xl font-bold text-primary">{currentMarine.water_temp_c}°C</p>
                                    </div>
                                    <div className="w-px h-10 bg-foreground/10" />
                                    <div className="text-center">
                                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Wave Height</p>
                                        <p className="text-2xl font-bold text-primary">{currentMarine.sig_ht_mt}m</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            <div className="glass p-5 flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Waves className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Swell Height</p>
                                    <p className="font-semibold">{currentMarine.swell_ht_mt} m</p>
                                </div>
                            </div>

                            <div className="glass p-5 flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Droplet className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Swell Period</p>
                                    <p className="font-semibold">{currentMarine.swell_period_secs} s</p>
                                </div>
                            </div>

                            <div className="glass p-5 flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Wind className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Wind Direction</p>
                                    <p className="font-semibold">{currentMarine.wind_dir}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Marine;
