import React from 'react';
import { WeatherDay } from '../types';
import { WeatherIcon } from './WeatherIcon';
import { Wind, Droplets } from 'lucide-react';

interface ForecastCardProps {
  day: WeatherDay;
  isToday?: boolean;
}

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric' }).format(date);
};

export const ForecastCard: React.FC<ForecastCardProps> = ({ day, isToday = false }) => {
  if (isToday) {
    return (
      <div className="col-span-1 md:col-span-2 lg:col-span-4 bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl transition-all duration-300 hover:bg-white/15">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="text-center md:text-left">
            <h2 className="text-xl md:text-2xl font-light text-blue-200 mb-1">Today</h2>
            <h3 className="text-4xl md:text-6xl font-bold text-white tracking-tight">{new Date(day.date).toLocaleDateString('en-GB', { weekday: 'long', month: 'long', day: 'numeric' })}</h3>
            <div className="mt-4 flex items-center justify-center md:justify-start gap-3">
              <span className="px-4 py-1.5 rounded-full bg-blue-500/20 text-blue-100 text-sm font-medium border border-blue-400/30">
                {day.condition}
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <WeatherIcon condition={day.condition} className="w-24 h-24 md:w-32 md:h-32 mb-4 animate-pulse-slow" />
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-6 text-center md:text-left">
            <div>
              <p className="text-sm text-blue-200 uppercase tracking-wider mb-1">Temperature</p>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold">{Math.round(day.temp_max)}°</span>
                <span className="text-xl text-blue-300/80 mb-1">{Math.round(day.temp_min)}°</span>
              </div>
            </div>
            
            <div className="space-y-4">
               <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-white/10">
                    <Wind className="w-5 h-5 text-teal-300" />
                  </div>
                  <div>
                    <p className="text-xs text-blue-200">Wind</p>
                    <p className="font-semibold">{day.wind}</p>
                  </div>
               </div>
               <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-white/10">
                    <Droplets className="w-5 h-5 text-blue-300" />
                  </div>
                  <div>
                    <p className="text-xs text-blue-200">Rain</p>
                    <p className="font-semibold">{day.rain_chance}</p>
                  </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all duration-300 flex flex-col items-center justify-between h-full min-h-[220px]">
      <div className="text-center">
        <p className="text-blue-200 font-medium mb-1">{formatDate(day.date)}</p>
        <WeatherIcon condition={day.condition} className="w-12 h-12 my-3 mx-auto transition-transform group-hover:scale-110 duration-300" />
        <p className="text-sm text-white/90 font-medium line-clamp-2 h-10 flex items-center justify-center">{day.condition}</p>
      </div>

      <div className="w-full space-y-3 mt-4">
        <div className="flex justify-center items-baseline gap-2">
           <span className="text-2xl font-bold">{Math.round(day.temp_max)}°</span>
           <span className="text-lg text-white/40">{Math.round(day.temp_min)}°</span>
        </div>
        
        <div className="grid grid-cols-2 gap-2 text-xs text-blue-100/80 pt-3 border-t border-white/10">
          <div className="flex flex-col items-center">
             <Wind className="w-4 h-4 mb-1 opacity-70" />
             <span className="truncate w-full text-center">{day.wind.split(' ')[0]}</span>
          </div>
          <div className="flex flex-col items-center">
             <Droplets className="w-4 h-4 mb-1 opacity-70" />
             <span>{day.rain_chance}</span>
          </div>
        </div>
      </div>
    </div>
  );
};