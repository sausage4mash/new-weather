/**
 * Isle of Wight Weather App
 * Pure Vanilla JS implementation using Open-Meteo API
 */

const app = {
    // Configuration
    config: {
        lat: 50.6938,
        lon: -1.3047, // Isle of Wight coordinates
        timezone: 'Europe/London',
        apiEndpoint: 'https://api.open-meteo.com/v1/forecast'
    },

    // DOM Elements
    elements: {
        refreshBtn: document.getElementById('refresh-btn'),
        refreshIcon: document.getElementById('refresh-icon'),
        loading: document.getElementById('loading'),
        error: document.getElementById('error'),
        errorMessage: document.getElementById('error-message'),
        forecastGrid: document.getElementById('forecast-grid'),
        footer: document.getElementById('footer'),
        lastUpdated: document.getElementById('last-updated')
    },

    // Weather Code to Icon/Label Mapping (WMO Code)
    weatherCodes: {
        0: { label: 'Clear Sky', icon: 'sun', color: 'text-orange-400' },
        1: { label: 'Mainly Clear', icon: 'sun', color: 'text-orange-300' },
        2: { label: 'Partly Cloudy', icon: 'cloud-sun', color: 'text-yellow-200' },
        3: { label: 'Overcast', icon: 'cloud', color: 'text-gray-300' },
        45: { label: 'Fog', icon: 'cloud-fog', color: 'text-gray-400' },
        48: { label: 'Depositing Rime Fog', icon: 'cloud-fog', color: 'text-gray-400' },
        51: { label: 'Light Drizzle', icon: 'cloud-drizzle', color: 'text-blue-300' },
        53: { label: 'Moderate Drizzle', icon: 'cloud-drizzle', color: 'text-blue-400' },
        55: { label: 'Dense Drizzle', icon: 'cloud-drizzle', color: 'text-blue-500' },
        61: { label: 'Slight Rain', icon: 'cloud-rain', color: 'text-blue-400' },
        63: { label: 'Moderate Rain', icon: 'cloud-rain', color: 'text-blue-500' },
        65: { label: 'Heavy Rain', icon: 'cloud-rain', color: 'text-blue-600' },
        71: { label: 'Slight Snow', icon: 'snowflake', color: 'text-white' },
        73: { label: 'Moderate Snow', icon: 'snowflake', color: 'text-white' },
        75: { label: 'Heavy Snow', icon: 'snowflake', color: 'text-white' },
        80: { label: 'Slight Showers', icon: 'cloud-rain', color: 'text-blue-300' },
        81: { label: 'Moderate Showers', icon: 'cloud-rain', color: 'text-blue-400' },
        82: { label: 'Violent Showers', icon: 'cloud-lightning', color: 'text-yellow-400' },
        95: { label: 'Thunderstorm', icon: 'cloud-lightning', color: 'text-yellow-400' },
        96: { label: 'Thunderstorm & Hail', icon: 'cloud-lightning', color: 'text-yellow-400' },
        99: { label: 'Heavy Hailstorm', icon: 'cloud-lightning', color: 'text-yellow-400' }
    },

    init() {
        this.bindEvents();
        this.fetchWeather();
    },

    bindEvents() {
        this.elements.refreshBtn.addEventListener('click', () => {
            this.fetchWeather();
        });
    },

    async fetchWeather() {
        this.setLoading(true);

        try {
            const url = `${this.config.apiEndpoint}?latitude=${this.config.lat}&longitude=${this.config.lon}&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max,windspeed_10m_max&timezone=${encodeURIComponent(this.config.timezone)}`;
            
            const response = await fetch(url);
            
            if (!response.ok) throw new Error('Failed to fetch weather data');
            
            const data = await response.json();
            this.renderForecast(data);
            this.updateTimestamp();
            this.setLoading(false);

        } catch (error) {
            console.error(error);
            this.showError('Failed to retrieve the latest forecast. Please check your connection.');
            this.setLoading(false, true);
        }
    },

    setLoading(isLoading, isError = false) {
        const { loading, forecastGrid, error, footer, refreshIcon } = this.elements;

        if (isLoading) {
            loading.classList.remove('hidden');
            forecastGrid.classList.add('hidden');
            footer.classList.add('hidden');
            error.classList.add('hidden');
            refreshIcon.classList.add('animate-spin');
        } else {
            loading.classList.add('hidden');
            refreshIcon.classList.remove('animate-spin');
            
            if (isError) {
                error.classList.remove('hidden');
            } else {
                forecastGrid.classList.remove('hidden');
                footer.classList.remove('hidden');
            }
        }
    },

    showError(msg) {
        this.elements.errorMessage.textContent = msg;
    },

    updateTimestamp() {
        const now = new Date();
        this.elements.lastUpdated.textContent = `Last updated: ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    },

    getWeatherInfo(code) {
        return this.weatherCodes[code] || { label: 'Unknown', icon: 'help-circle', color: 'text-gray-400' };
    },

    formatDate(dateString, isToday) {
        const date = new Date(dateString);
        if (isToday) {
            return date.toLocaleDateString('en-GB', { weekday: 'long', month: 'long', day: 'numeric' });
        }
        return date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric' });
    },

    renderForecast(data) {
        const { daily } = data;
        const container = this.elements.forecastGrid;
        container.innerHTML = '';

        // We only need 5 days
        const daysToRender = 5;

        for (let i = 0; i < daysToRender; i++) {
            const isToday = i === 0;
            
            const date = daily.time[i];
            const maxTemp = Math.round(daily.temperature_2m_max[i]);
            const minTemp = Math.round(daily.temperature_2m_min[i]);
            const windSpeed = Math.round(daily.windspeed_10m_max[i]);
            const rainChance = daily.precipitation_probability_max[i];
            const weatherCode = daily.weathercode[i];
            const weatherInfo = this.getWeatherInfo(weatherCode);

            let html = '';

            if (isToday) {
                // Featured "Today" Card
                html = `
                    <div class="col-span-1 md:col-span-2 lg:col-span-4 bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl transition-all duration-300 hover:bg-white/15">
                        <div class="flex flex-col md:flex-row items-center justify-between gap-8">
                            <div class="text-center md:text-left">
                                <h2 class="text-xl md:text-2xl font-light text-blue-200 mb-1">Today</h2>
                                <h3 class="text-4xl md:text-6xl font-bold text-white tracking-tight">${this.formatDate(date, true)}</h3>
                                <div class="mt-4 flex items-center justify-center md:justify-start gap-3">
                                    <span class="px-4 py-1.5 rounded-full bg-blue-500/20 text-blue-100 text-sm font-medium border border-blue-400/30">
                                        ${weatherInfo.label}
                                    </span>
                                </div>
                            </div>

                            <div class="flex flex-col items-center">
                                <i data-lucide="${weatherInfo.icon}" class="w-24 h-24 md:w-32 md:h-32 mb-4 ${weatherInfo.color} animate-pulse-slow"></i>
                            </div>

                            <div class="grid grid-cols-2 gap-x-12 gap-y-6 text-center md:text-left min-w-[200px]">
                                <div>
                                    <p class="text-sm text-blue-200 uppercase tracking-wider mb-1">Temperature</p>
                                    <div class="flex items-end justify-center md:justify-start gap-2">
                                        <span class="text-4xl font-bold">${maxTemp}°</span>
                                        <span class="text-xl text-blue-300/80 mb-1">${minTemp}°</span>
                                    </div>
                                </div>
                                
                                <div class="space-y-4">
                                   <div class="flex items-center gap-3 justify-center md:justify-start">
                                      <div class="p-2 rounded-full bg-white/10">
                                        <i data-lucide="wind" class="w-5 h-5 text-teal-300"></i>
                                      </div>
                                      <div class="text-left">
                                        <p class="text-xs text-blue-200">Wind</p>
                                        <p class="font-semibold">${windSpeed} km/h</p>
                                      </div>
                                   </div>
                                   <div class="flex items-center gap-3 justify-center md:justify-start">
                                      <div class="p-2 rounded-full bg-white/10">
                                        <i data-lucide="droplets" class="w-5 h-5 text-blue-300"></i>
                                      </div>
                                      <div class="text-left">
                                        <p class="text-xs text-blue-200">Rain</p>
                                        <p class="font-semibold">${rainChance}%</p>
                                      </div>
                                   </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            } else {
                // Standard Card
                html = `
                    <div class="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all duration-300 flex flex-col items-center justify-between h-full min-h-[220px]">
                        <div class="text-center w-full">
                            <p class="text-blue-200 font-medium mb-1">${this.formatDate(date, false)}</p>
                            <div class="flex justify-center my-4 transform transition-transform duration-300 group-hover:scale-110">
                                <i data-lucide="${weatherInfo.icon}" class="w-12 h-12 ${weatherInfo.color}"></i>
                            </div>
                            <p class="text-sm text-white/90 font-medium line-clamp-1">${weatherInfo.label}</p>
                        </div>

                        <div class="w-full space-y-3 mt-4">
                            <div class="flex justify-center items-baseline gap-2">
                               <span class="text-2xl font-bold">${maxTemp}°</span>
                               <span class="text-lg text-white/40">${minTemp}°</span>
                            </div>
                            
                            <div class="grid grid-cols-2 gap-2 text-xs text-blue-100/80 pt-3 border-t border-white/10">
                                <div class="flex flex-col items-center">
                                    <i data-lucide="wind" class="w-4 h-4 mb-1 opacity-70"></i>
                                    <span>${windSpeed} km/h</span>
                                </div>
                                <div class="flex flex-col items-center">
                                    <i data-lucide="droplets" class="w-4 h-4 mb-1 opacity-70"></i>
                                    <span>${rainChance}%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }

            container.innerHTML += html;
        }

        // Re-initialize Lucide icons for the new content
        lucide.createIcons();
    }
};

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
