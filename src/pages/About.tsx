import Header from "@/components/Header";
import { Info, ExternalLink, Database, Code2 } from "lucide-react";

const About = () => {
    return (
        <div className="weather-bg min-h-screen">
            <div className="max-w-5xl mx-auto px-4 py-6 md:px-6 md:py-8">
                <Header
                    onSearch={() => { }}
                    title="About WeatherCast"
                    icon={<Info className="w-7 h-7 text-primary" />}
                />

                <div className="grid gap-6 md:grid-cols-2">
                    <section className="glass-strong p-6 md:p-8 space-y-4">
                        <div className="flex items-center gap-3 text-primary mb-2">
                            <Database className="w-6 h-6" />
                            <h2 className="text-xl font-bold">Data Source</h2>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                            This application is powered by <a href="https://www.weatherapi.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium inline-flex items-center gap-1">WeatherAPI.com <ExternalLink className="w-3 h-3" /></a>.
                        </p>
                        <p className="text-sm text-muted-foreground bg-foreground/5 p-4 rounded-lg italic">
                            WeatherAPI.com provides a comprehensive range of weather data, including real-time, 14-day forecast, historical, and marine weather.
                        </p>
                        <div className="pt-4">
                            <a
                                href="https://www.weatherapi.com/docs/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-full hover:bg-primary/20 transition-colors"
                            >
                                API Documentation <ExternalLink className="w-4 h-4" />
                            </a>
                        </div>
                    </section>

                    <section className="glass-strong p-6 md:p-8 space-y-4">
                        <div className="flex items-center gap-3 text-primary mb-2">
                            <Code2 className="w-6 h-6" />
                            <h2 className="text-xl font-bold">Project Info</h2>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                            WeatherCast is a modern weather dashboard built with React, Vite, and Shadcn/UI. It features:
                        </p>
                        <ul className="grid grid-cols-1 gap-2 text-sm text-muted-foreground list-disc list-inside ml-2">
                            <li>Real-time weather tracking</li>
                            <li>Daily and hourly forecasts</li>
                            <li>Historical weather data</li>
                            <li>Marine and sea conditions</li>
                            <li>Dynamic units (Metric/Imperial)</li>
                            <li>Dark and light mode support</li>
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default About;
