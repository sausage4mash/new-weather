import React from 'react';
import { 
  Sun, 
  Cloud, 
  CloudSun, 
  CloudRain, 
  CloudLightning, 
  Snowflake, 
  Wind, 
  CloudFog, 
  Umbrella 
} from 'lucide-react';

interface WeatherIconProps {
  condition: string;
  className?: string;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ condition, className = "w-8 h-8" }) => {
  const lowerCondition = condition.toLowerCase();

  if (lowerCondition.includes('storm') || lowerCondition.includes('thunder')) {
    return <CloudLightning className={`${className} text-yellow-400`} />;
  }
  if (lowerCondition.includes('snow') || lowerCondition.includes('ice') || lowerCondition.includes('flurry')) {
    return <Snowflake className={`${className} text-blue-200`} />;
  }
  if (lowerCondition.includes('rain') || lowerCondition.includes('drizzle') || lowerCondition.includes('shower')) {
    return <CloudRain className={`${className} text-blue-400`} />;
  }
  if (lowerCondition.includes('fog') || lowerCondition.includes('mist') || lowerCondition.includes('haze')) {
    return <CloudFog className={`${className} text-gray-400`} />;
  }
  if (lowerCondition.includes('partly') && lowerCondition.includes('cloud')) {
    return <CloudSun className={`${className} text-orange-300`} />;
  }
  if (lowerCondition.includes('cloud') || lowerCondition.includes('overcast')) {
    return <Cloud className={`${className} text-gray-300`} />;
  }
  if (lowerCondition.includes('wind') || lowerCondition.includes('breez')) {
    return <Wind className={`${className} text-teal-200`} />;
  }
  if (lowerCondition.includes('clear') || lowerCondition.includes('sun')) {
    return <Sun className={`${className} text-orange-400`} />;
  }

  // Fallback
  return <CloudSun className={`${className} text-yellow-100`} />;
};