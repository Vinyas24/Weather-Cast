import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getHistoryWeather, WeatherApiError } from "@/lib/weather-api";
import Header from "@/components/Header";
import CurrentWeather from "@/components/weather/CurrentWeather";
import HourlyForecast from "@/components/weather/HourlyForecast";
import { format, subDays } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { CalendarIcon, History as HistoryIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const History = () => {
    const [query, setQuery] = useState("auto:ip");
    const [date, setDate] = useState<Date>(subDays(new Date(), 1));

    const { data, isLoading, error } = useQuery({
        queryKey: ["weather-history", query, format(date, "yyyy-MM-dd")],
        queryFn: () => getHistoryWeather(query, format(date, "yyyy-MM-dd")),
        retry: 1,
        staleTime: 5 * 60 * 1000,
    });

    const isLimitError = error instanceof WeatherApiError && [2007, 2008, 2009].includes(error.code || 0);

    return (
        <div className="weather-bg min-h-screen">
            <div className="max-w-5xl mx-auto px-4 py-6 md:px-6 md:py-8">
                <Header
                    onSearch={setQuery}
                    title="Historical Weather"
                    icon={<HistoryIcon className="w-7 h-7 text-primary" />}
                />

                <div className="mb-6 flex justify-center sm:justify-end">
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                                variant={"outline"}
                                className={cn(
                                    "glass w-[240px] justify-start text-left font-normal",
                                    !date && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date ? format(date, "PPP") : <span>Pick a date</span>}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="end">
                            <Calendar
                                mode="single"
                                selected={date}
                                onSelect={(d) => d && setDate(d)}
                                disabled={(date) => date > subDays(new Date(), 1) || date < subDays(new Date(), 30)}
                                initialFocus
                            />
                        </PopoverContent>
                    </Popover>
                </div>

                {isLoading && (
                    <div className="flex items-center justify-center py-32">
                        <div className="glass-strong p-8 text-center">
                            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                            <p className="text-sm text-muted-foreground">Loading historical data...</p>
                        </div>
                    </div>
                )}

                {error && !isLoading && (
                    <div className="flex items-center justify-center py-32">
                        <div className="glass-strong p-8 text-center max-w-sm">
                            <p className="text-sm text-destructive mb-2">
                                {isLimitError ? "API Limit Exceeded" : "Failed to load historical data"}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {isLimitError
                                    ? "The monthly API quota has been reached. Please try again later."
                                    : "Try a different city or date. Note: Free API might have limits."}
                            </p>
                        </div>
                    </div>
                )}

                {data && (
                    <div className="space-y-4">
                        <CurrentWeather location={data.location} current={data.forecast.forecastday[0].day as any} today={data.forecast.forecastday[0]} />
                        <HourlyForecast hours={data.forecast.forecastday[0].hour} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default History;
