const apiKey = "8112c5ab6818ed985a6670473d2620c9";

function getLocation() {
    if (!navigator.geolocation) {
        alert("تحديد الموقع غير مدعوم");
        return;
    }
    navigator.geolocation.getCurrentPosition(getWeatherByCoords, () => alert("فشل تحديد الموقع"));
}

async function getWeatherByCoords(position) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${position.coords.latitude}&lon=${position.coords.longitude}&appid=${apiKey}&units=metric&lang=ar`;
    fetchWeatherData(url);
}

async function getWeather() {
    const city = document.getElementById("city").value.trim();
    if (!city) return;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric&lang=ar`;
    fetchWeatherData(url);
}

async function fetchWeatherData(url) {
    try {
        const res = await fetch(url);
        const data = await res.json();
        if (data.cod != 200) throw new Error();
        displayWeather(data);
    } catch {
        document.getElementById("weather").innerHTML = '<div class="error-msg">❌ تعذر جلب البيانات</div>';
    }
}

function displayWeather(data) {
    document.getElementById("weather").innerHTML = `
        <div class="weather-info">
            <div class="city-header">📍 ${data.name}</div>
            <div class="weather-desc">${data.weather[0].description}</div>
            <div class="temp-display">${Math.round(data.main.temp)}°C</div>
            <div class="details-grid">
                <div class="detail-item">💧 الرطوبة<br><b>${data.main.humidity}%</b></div>
                <div class="detail-item">🌬️ الرياح<br><b>${data.wind.speed} م/ث</b></div>
            </div>
        </div>
    `;
}

// تنفيذ تلقائي للموقع عند التحميل
window.onload = getLocation;