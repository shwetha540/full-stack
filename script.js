async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const result = document.getElementById("result");

  if (city === "") {
    result.innerHTML = "⚠ Please enter a city name!";
    return;
  }

  try {
    // Step 1: Convert City Name → Latitude & Longitude (Geocoding API)
    const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;

    const geoResponse = await fetch(geoURL);
    const geoData = await geoResponse.json();

    if (!geoData.results) {
      result.innerHTML = "❌ City not found!";
      return;
    }

    const lat = geoData.results[0].latitude;
    const lon = geoData.results[0].longitude;
    const place = geoData.results[0].name;
    const country = geoData.results[0].country;

    // Step 2: Fetch Weather Data using lat & lon
    const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

    const weatherResponse = await fetch(weatherURL);
    const weatherData = await weatherResponse.json();

    const temp = weatherData.current_weather.temperature;
    const wind = weatherData.current_weather.windspeed;

    result.innerHTML = `
      <h3>📍 ${place}, ${country}</h3>
      <p>🌡 Temperature: <b>${temp}°C</b></p>
      <p>💨 Wind Speed: <b>${wind} km/h</b></p>
    `;
  } catch (error) {
    result.innerHTML = "⚠ Error fetching data. Try again!";
  }
}