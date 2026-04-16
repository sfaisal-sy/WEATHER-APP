// ===========================
//  Weather App - app.js
// ===========================

// ── STEP 1: Get your FREE API key from https://openweathermap.org/api
//            then replace "YOUR_API_KEY_HERE" below with it.
const API_KEY = "a7a29822b56d1cdce7db94a3ce8615d2";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// ── STEP 2: Grab references to HTML elements we'll use
const searchBtn    = document.getElementById("searchBtn");
const cityInput    = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");
const errorMsg     = document.getElementById("errorMsg");
const loadingSpinner = document.getElementById("loadingSpinner");

// Result elements
const cityNameEl   = document.getElementById("cityName");
const dateTextEl   = document.getElementById("dateText");
const weatherIconEl = document.getElementById("weatherIcon");
const temperatureEl = document.getElementById("temperature");
const conditionEl  = document.getElementById("condition");
const humidityEl   = document.getElementById("humidity");
const windSpeedEl  = document.getElementById("windSpeed");
const visibilityEl = document.getElementById("visibility");


// ── STEP 3: Listen for button click
searchBtn.addEventListener("click", function () {
  const cityName = cityInput.value.trim();

  // Don't search if input is empty
  if (cityName === "") {
    showError("Please enter a city name.");
    return;
  }

  fetchWeather(cityName);
});

// Allow pressing "Enter" key to search too
cityInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    searchBtn.click();
  }
});


// ── STEP 4: Fetch weather data from OpenWeatherMap API
async function fetchWeather(city) {
  // Show loading, hide old results and errors
  showLoading();

  const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    const response = await fetch(url);

    // If city not found or API key is wrong
    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    displayWeather(data);

  } catch (error) {
    showError("City not found. Please check the spelling and try again.");
  }
}


// ── STEP 5: Show weather data on the page
function displayWeather(data) {
  hideLoading();
  hideError();

  // City name & country
  cityNameEl.textContent = `${data.name}, ${data.sys.country}`;

  // Today's date
  dateTextEl.textContent = getFormattedDate();

  // Temperature
  temperatureEl.textContent = `${Math.round(data.main.temp)}°C`;

  // Weather condition description
  conditionEl.textContent = data.weather[0].description;

  // Weather icon (emoji)
  weatherIconEl.textContent = getWeatherEmoji(data.weather[0].main);

  // Extra details
  humidityEl.textContent   = `${data.main.humidity}%`;
  windSpeedEl.textContent  = `${Math.round(data.wind.speed * 3.6)} km/h`; // m/s → km/h
  visibilityEl.textContent = `${(data.visibility / 1000).toFixed(1)} km`;

  // Show the result section
  weatherResult.classList.remove("d-none");
}


// ── HELPER: Get today's date as a readable string
function getFormattedDate() {
  const now = new Date();
  const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
  return now.toLocaleDateString("en-US", options);
}


// ── HELPER: Map weather condition to an emoji
function getWeatherEmoji(condition) {
  const emojiMap = {
    Clear:        "☀️",
    Clouds:       "☁️",
    Rain:         "🌧️",
    Drizzle:      "🌦️",
    Thunderstorm: "⛈️",
    Snow:         "❄️",
    Mist:         "🌫️",
    Fog:          "🌫️",
    Haze:         "🌫️",
    Dust:         "🌪️",
    Sand:         "🌪️",
    Smoke:        "🌫️",
    Tornado:      "🌪️",
  };

  return emojiMap[condition] || "🌡️";
}


// ── HELPER: Show loading spinner
function showLoading() {
  loadingSpinner.classList.remove("d-none");
  weatherResult.classList.add("d-none");
  errorMsg.classList.add("d-none");
}

// ── HELPER: Hide loading spinner
function hideLoading() {
  loadingSpinner.classList.add("d-none");
}

// ── HELPER: Show error message
function showError(message) {
  hideLoading();
  errorMsg.textContent = "⚠️ " + message;
  errorMsg.classList.remove("d-none");
  weatherResult.classList.add("d-none");
}

// ── HELPER: Hide error message
function hideError() {
  errorMsg.classList.add("d-none");
}
