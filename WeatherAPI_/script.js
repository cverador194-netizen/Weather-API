document.addEventListener('DOMContentLoaded', () => {
    const apiKey = '17f85d49fbb5a34fa0d3720a342ef152';

    const cityInput = document.getElementById('cityInput');
    const weatherResult = document.getElementById('weatherResult');
    const forecastDiv = document.getElementById('forecast');
    const themeBtn = document.getElementById('toggleTheme');

    // Get weather button
    document.getElementById('getWeatherBtn').addEventListener('click', getWeather);

    // Day / Night toggle
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('night');
        document.body.classList.toggle('day');

        themeBtn.textContent =
            document.body.classList.contains('night') ? '☀️' : '🌙';
    });

    function getWeather() {
        const city = cityInput.value.trim();
        weatherResult.innerHTML = '';
        forecastDiv.innerHTML = '';

        if (city === '') {
            alert('Please enter a city name');
            return;
        }

        // CURRENT WEATHER
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
            .then(res => res.json())
            .then(data => {
                weatherResult.innerHTML = `
                    <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
                    <p><strong>Weather:</strong> ${data.weather[0].description}</p>
                    <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
                    <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
                `;
            });

        // 5-DAY FORECAST
        fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`)
            .then(res => res.json())
            .then(data => {
                const dailyForecast = data.list.filter(item =>
                    item.dt_txt.includes("12:00:00")
                );

                dailyForecast.forEach(day => {
                    const date = new Date(day.dt_txt).toLocaleDateString();
                    forecastDiv.innerHTML += `
                        <div class="forecast-card">
                            <p>${date}</p>
                            <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
                            <p>${day.main.temp}°C</p>
                        </div>
                    `;
                });
            });
    }
});
