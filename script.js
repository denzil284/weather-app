const weatherBtn = document.getElementById("WeatherBtn");
const sampleText = document.getElementById("Sample");

weatherBtn.onclick = fetchWeatherData;


    const API_KEY = "2835d8f12c6725dcf5564f87e71faa75";
    const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

    async function fetchWeatherData(){
        try {
        const city = document.getElementById("city").value;
        const response = await fetch(`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }
        const data = await response.json();
        displayWeatherData(data);
        
        } catch (error)  {
        console.error("There has been a problem with your fetch operation:", error);
        }
    }

    function displayWeatherData(data) {
    if (!data) {
        document.getElementById("weatherResult").innerText =
        "Could not retrieve weather data.";
        return;
    }

        const weatherResult = document.getElementById("weatherResult");
        const icon = data.weather[0].icon;

        weatherResult.innerHTML = `
        <div class="weather-card">
        <h2>${data.name}</h2>

        <img 
        src="https://openweathermap.org/img/wn/${icon}@2x.png"
        alt="Weather icon"/>

        <p class="temp">${data.main.temp}°C</p>
        <p class="feels-like">Feels like ${data.main.feels_like}°C</p>
        <p class="description">${data.weather[0].description}</p>
    </div>`;
}
