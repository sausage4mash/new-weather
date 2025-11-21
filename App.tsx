import React, { useEffect, useState } from 'react';
import { fetchWeatherForecast } from './services/weatherService';
import { WeatherData } from './types';
import { Layout } from './components/Layout';
import { ForecastCard } from './components/ForecastCard';
import { MapPin, RefreshCw, AlertCircle, Info, ExternalLink } from 'lucide-react';

const App: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const loadWeather = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeatherForecast();
      setWeather(data);
      setLastUpdated(new Date());
    } catch (err: any) {
      setError(err.message || "Unable to retrieve weather data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWeather();
  }, []);

  return (
    <Layout>
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-500/20 rounded-2xl border border-blue-400/20">
            <MapPin className="w-8 h-8 text-blue-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-200">
              Isle of Wight
            </h1>
            <p className="text-blue-200/60 text-sm font-medium tracking-wide uppercase">
              United Kingdom
            </p>
          </div>
        </div>

        <button 
          onClick={loadWeather}
          disabled={loading}
          className="group flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RefreshCw className={`w-4 h-4 text-blue-300 ${loading ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}`} />
          <span className="text-sm font-medium text-blue-100">Refresh</span>
        </button>
      </header>

      {/* Main Content */}
      <main>
        {loading && !weather ? (
          <div className="flex flex-col items-center justify-center min-h-[400px] animate-pulse">
             <div className="relative w-24 h-24 mb-6">
                <div className="absolute inset-0 border-t-4 border-blue-400 rounded-full animate-spin"></div>
                <div className="absolute inset-2 border-t-4 border-teal-400 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1s' }}></div>
             </div>
             <p className="text-blue-200 text-lg font-light">Consulting the clouds...</p>
             <p className="text-blue-200/40 text-sm mt-2">Powered by Gemini & Google Search</p>
          </div>
        ) : error ? (
          <div className="bg-red-500/10 border border-red-500/20 rounded-3xl p-8 text-center max-w-xl mx-auto">
            <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Weather Check Failed</h2>
            <p className="text-red-200 mb-6">{error}</p>
            <button 
              onClick={loadWeather}
              className="px-6 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-100 rounded-lg transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : weather ? (
          <div className="space-y-8 animate-fade-in-up">
            
            {/* Forecast Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {/* Today (First item, spans full width or large) */}
              {weather.forecast.length > 0 && (
                <ForecastCard day={weather.forecast[0]} isToday={true} />
              )}

              {/* Next 4 Days */}
              {weather.forecast.slice(1).map((day, index) => (
                <ForecastCard key={day.date + index} day={day} />
              ))}
            </div>

            {/* Footer / Info */}
            <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs text-blue-200/40">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4" />
                <span>
                  Last updated: {lastUpdated?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              
              {/* Grounding Sources */}
              {weather.sources && weather.sources.length > 0 && (
                <div className="flex flex-wrap gap-2 items-center">
                  <span>Sources:</span>
                  {weather.sources.map((source, i) => (
                    <a 
                      key={i}
                      href={source.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 hover:text-blue-300 transition-colors bg-white/5 px-2 py-1 rounded"
                    >
                      {source.title} <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              )}
            </div>

          </div>
        ) : null}
      </main>
      
      {/* Global CSS for custom animation that Tailwind Config doesn't cover by default without extra setup */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-pulse-slow {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </Layout>
  );
};

export default App;