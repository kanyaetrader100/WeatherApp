let currentTempC = null;
let showingCelsius = true;

async function GetData() {
    const cityInput = document.getElementById("cityName").value.trim();

    if (!cityInput) {
        setStatus("Enter a city");
        return;
    }

    setStatus("Loading...");

    try {
        const location = await getCoordinates(cityInput);
        const weather = await getWeather(location);
        displayWeather(location, weather);
    } catch (error) {
        setStatus(error.message);
    }
}

async function getCoordinates(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Geocoding failed");

    const data = await response.json();
    if (!data.results || data.results.length === 0) {
        throw new Error("City not found");
    }
    return data.results[0];
}

async function getWeather({ latitude, longitude }) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m&timezone=auto`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Weather request failed");

    const data = await response.json();
    return {
        temp: data.current.temperature_2m,
        time: data.current.time.split("T")[1] // local time at the city, "HH:MM"
    };
}

function displayWeather(location, weather) {
    currentTempC = weather.temp;
    showingCelsius = true;
    renderTemp();

    document.getElementById("convertBtn").textContent = "Convert to °F";
    document.getElementById("city").textContent = location.name;
    document.getElementById("country").textContent = location.country;
    document.getElementById("coords").textContent =
        `Lat ${location.latitude.toFixed(2)} | Lon ${location.longitude.toFixed(2)}`;
    document.getElementById("time").textContent = weather.time;
}

function ConvertTemp() {
    if (currentTempC === null) return;

    showingCelsius = !showingCelsius;
    renderTemp();
    document.getElementById("convertBtn").textContent =
        showingCelsius ? "Convert to °F" : "Convert to °C";
}

function renderTemp() {
    const el = document.getElementById("temperature");
    if (showingCelsius) {
        el.textContent = `${currentTempC.toFixed(1)}°C`;
    } else {
        el.textContent = `${(currentTempC * 9 / 5 + 32).toFixed(1)}°F`;
    }
}

function setStatus(message) {
    currentTempC = null;
    document.getElementById("temperature").textContent = "--";
    document.getElementById("city").textContent = message;
    document.getElementById("country").textContent = "";
    document.getElementById("coords").textContent = "";
    document.getElementById("time").textContent = "";
}

// Press Enter to search
document.getElementById("cityName").addEventListener("keydown", (event) => {
    if (event.key === "Enter") GetData();
});