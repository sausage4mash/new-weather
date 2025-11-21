export interface WeatherDay {
  date: string;
  temp_max: number;
  temp_min: number;
  condition: string;
  wind: string;
  rain_chance: string;
}

export interface WeatherData {
  location: string;
  forecast: WeatherDay[];
  sources?: { title: string; uri: string }[];
}

export type WeatherIconType = 
  | 'Sunny' 
  | 'Cloudy' 
  | 'PartlyCloudy' 
  | 'Rain' 
  | 'Storm' 
  | 'Snow' 
  | 'Fog' 
  | 'Windy'
  | 'Unknown';