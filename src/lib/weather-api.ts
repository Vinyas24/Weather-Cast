const API_KEY = "1baed9e8d168466fb8f75626261902";
// const API_KEY = "03a348b13ad74c279be54329261802";
const BASE = "https://api.weatherapi.com/v1";

export interface WeatherCondition {
  text: string;
  icon: string;
  code: number;
}

export interface AirQualityData {
  co: number;
  no2: number;
  o3: number;
  so2: number;
  pm2_5: number;
  pm10: number;
  "us-epa-index": number;
  "gb-defra-index": number;
}

export interface CurrentData {
  temp_c: number;
  temp_f: number;
  is_day: number;
  condition: WeatherCondition;
  wind_mph: number;
  wind_kph: number;
  wind_degree: number;
  wind_dir: string;
  pressure_mb: number;
  pressure_in: number;
  precip_mm: number;
  precip_in: number;
  humidity: number;
  cloud: number;
  feelslike_c: number;
  feelslike_f: number;
  dewpoint_c: number;
  dewpoint_f: number;
  vis_km: number;
  vis_miles: number;
  uv: number;
  gust_mph: number;
  gust_kph: number;
  air_quality?: AirQualityData;
}

export interface LocationData {
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  tz_id: string;
  localtime_epoch: number;
  localtime: string;
}

export interface AstroData {
  sunrise: string;
  sunset: string;
  moonrise: string;
  moonset: string;
  moon_phase: string;
  moon_illumination: number;
  is_moon_up: number;
  is_sun_up: number;
}

export interface HourData {
  time_epoch: number;
  time: string;
  temp_c: number;
  temp_f: number;
  is_day: number;
  condition: WeatherCondition;
  wind_kph: number;
  wind_mph: number;
  wind_dir: string;
  humidity: number;
  feelslike_c: number;
  feelslike_f: number;
  chance_of_rain: number;
  chance_of_snow: number;
  uv: number;
}

export interface ForecastDayData {
  date: string;
  day: {
    maxtemp_c: number;
    maxtemp_f: number;
    mintemp_c: number;
    mintemp_f: number;
    avgtemp_c: number;
    maxwind_kph: number;
    maxwind_mph: number;
    totalprecip_mm: number;
    avghumidity: number;
    daily_chance_of_rain: number;
    daily_chance_of_snow: number;
    condition: WeatherCondition;
    uv: number;
    air_quality?: AirQualityData;
  };
  astro: AstroData;
  hour: HourData[];
}

export interface WeatherResponse {
  location: LocationData;
  current: CurrentData;
  forecast: { forecastday: ForecastDayData[] };
}

export interface MarineResponse {
  location: LocationData;
  forecast: {
    forecastday: Array<{
      date: string;
      day: {
        maxtemp_c: number;
        maxtemp_f: number;
        mintemp_c: number;
        mintemp_f: number;
        condition: WeatherCondition;
      };
      hour: Array<HourData & {
        sig_ht_mt: number;
        swell_ht_mt: number;
        swell_dir: number;
        swell_period_secs: number;
        water_temp_c: number;
        water_temp_f: number;
      }>;
    }>
  };
}

export interface HistoryResponse {
  location: LocationData;
  forecast: { forecastday: ForecastDayData[] };
}

export interface SearchResult {
  id: number;
  name: string;
  region: string;
  country: string;
}

export class WeatherApiError extends Error {
  code?: number;
  constructor(message: string, code?: number) {
    super(message);
    this.name = "WeatherApiError";
    this.code = code;
  }
}

async function handleResponse(res: Response) {
  if (!res.ok) {
    let errorData;
    try {
      errorData = await res.json();
    } catch {
      throw new WeatherApiError("Failed to fetch weather data");
    }
    const message = errorData?.error?.message || "Failed to fetch weather data";
    const code = errorData?.error?.code;
    throw new WeatherApiError(message, code);
  }
  return res.json();
}

export async function getWeatherForecast(query: string): Promise<WeatherResponse> {
  const res = await fetch(
    `${BASE}/forecast.json?key=${API_KEY}&q=${encodeURIComponent(query)}&days=3&aqi=yes&alerts=yes`
  );
  return handleResponse(res);
}

export async function getHistoryWeather(query: string, date: string): Promise<HistoryResponse> {
  const res = await fetch(
    `${BASE}/history.json?key=${API_KEY}&q=${encodeURIComponent(query)}&dt=${date}`
  );
  return handleResponse(res);
}

export async function getMarineWeather(query: string): Promise<MarineResponse> {
  const res = await fetch(
    `${BASE}/marine.json?key=${API_KEY}&q=${encodeURIComponent(query)}&days=1`
  );
  return handleResponse(res);
}

export async function searchLocations(query: string): Promise<SearchResult[]> {
  if (query.length < 3) return [];
  const res = await fetch(
    `${BASE}/search.json?key=${API_KEY}&q=${encodeURIComponent(query)}`
  );
  if (!res.ok) return [];
  return res.json();
}

export function iconUrl(icon: string) {
  return `https:${icon.replace("64x64", "128x128")}`;
}
