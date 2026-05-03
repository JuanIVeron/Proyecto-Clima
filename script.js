async function getWeather(city) {
  const url = `https://wttr.in/${city}?format=j1`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    const temp = data.current_condition[0].temp_C;
    const desc = data.current_condition[0].weatherDesc[0].value;
    const humidity = data.current_condition[0].humidity;
    const wind = data.current_condition[0].windspeedKmph;

    document.getElementById("weatherResult").innerHTML = `
      <h2>${city}</h2>
      <p>🌡️ ${temp}°C</p>
      <p>☁️ ${desc}</p>
      <p>💧 Humedad: ${humidity}%</p>
      <p>💨 Viento: ${wind} km/h</p>
    `;

  } catch (error) {
    document.getElementById("weatherResult").innerHTML = "Error al obtener clima";
  }
}

// Botón
function searchWeather() {
  const city = document.getElementById("cityInput").value;
  if (city) getWeather(city);
}

// Enter
document.getElementById("cityInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    searchWeather();
  }
});

// 📍 Geolocalización automática
navigator.geolocation.getCurrentPosition(async (position) => {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;

  const url = `https://wttr.in/${lat},${lon}?format=j1`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    const temp = data.current_condition[0].temp_C;
    const desc = data.current_condition[0].weatherDesc[0].value;

    document.getElementById("weatherResult").innerHTML = `
      <h2>Tu ubicación</h2>
      <p>🌡️ ${temp}°C</p>
      <p>☁️ ${desc}</p>
    `;
  } catch (error) {
    console.log(error);
  }
});