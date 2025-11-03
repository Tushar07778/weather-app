const apiKey = 'ee1a09130892216e35349ddf0a3cb671'; // Replace with your OpenWeatherMap API key
const cityInput = document.getElementById('cityInput');
const getWeatherBtn = document.getElementById('getWeatherBtn');
const weatherInfo = document.getElementById('weatherInfo');
const cityName = document.getElementById('cityName');
const description = document.getElementById('description');
const temperature = document.getElementById('temperature');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const feelsLike = document.getElementById('feelsLike');
const weatherIcon = document.getElementById('weatherIcon');
const error = document.getElementById('error');
const errorText = document.getElementById('errorText');
const loading = document.getElementById('loading');
const body = document.getElementById('body');

getWeatherBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (!city) {
        showError('Please enter a city name!');
        return;
    }
    fetchWeather(city);
});

async function fetchWeather(city) {
    loading.classList.remove('hidden');
    weatherInfo.classList.add('hidden');
    error.classList.add('hidden');
    try {
        // Basic client-side validation for API key
        if (!apiKey || apiKey.trim().length < 10 || apiKey.toLowerCase().includes('replace')) {
            throw new Error('API key is missing or looks invalid. Check the `apiKey` in main.js.');
        }

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
        const response = await fetch(url);
        // Parse JSON body (API returns useful message fields even on errors)
        const data = await response.json();

        if (!response.ok) {
            // OpenWeatherMap typically returns { cod: 401, message: "Invalid API key" } or similar
            const serverMsg = data && data.message ? data.message : `HTTP ${response.status}`;
            throw new Error(serverMsg);
        }

        displayWeather(data);
    } catch (err) {
        showError(err.message);
        console.error('fetchWeather error:', err);
    } finally {
        loading.classList.add('hidden');
    }
}

function displayWeather(data) {
    cityName.textContent = data.name;
    description.textContent = data.weather[0].description;
    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    humidity.textContent = data.main.humidity;
    windSpeed.textContent = data.wind.speed;
    feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    
    // Dynamic background based on weather
    const weatherMain = data.weather[0].main.toLowerCase();
    if (weatherMain.includes('clear')) {
        body.className = 'min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-400 to-orange-500 transition-all duration-500';
    } else if (weatherMain.includes('rain')) {
        body.className = 'min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-600 to-blue-800 transition-all duration-500';
    } else if (weatherMain.includes('cloud')) {
        body.className = 'min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-400 to-gray-600 transition-all duration-500';
    } else {
        body.className = 'min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 to-purple-500 transition-all duration-500';
    }
    
    weatherInfo.classList.remove('hidden');
    error.classList.add('hidden');
}

function showError(message) {
    errorText.textContent = message;
    error.classList.remove('hidden');
    weatherInfo.classList.add('hidden');
    loading.classList.add('hidden');
}