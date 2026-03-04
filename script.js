async function getWeather() {
    const city = document.getElementById("city").value.trim();

    if (!city) {
        document.getElementById("weatherResult").innerHTML = "Please enter a city name!";
        return;
    }

    try {
        // Step 1: Convert city name to latitude & longitude
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );
        const geoData = await geoResponse.json();

        if (!geoData.results) {
            document.getElementById("weatherResult").innerHTML = "City not found!";
            return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        // Step 2: Get weather data
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );
        const weatherData = await weatherResponse.json();

        const temp = weatherData.current_weather.temperature;
        const wind = weatherData.current_weather.windspeed;

        document.getElementById("weatherResult").innerHTML = `
            <h3>${name}, ${country}</h3>
            <p>🌡 Temperature: ${temp} °C</p>
            <p>💨 Wind Speed: ${wind} km/h</p>
        `;

    } catch (error) {
        document.getElementById("weatherResult").innerHTML = "Error fetching data!";
    }
}