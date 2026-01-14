/* --------------------------------------------------
   WORLD CLOCK — ENHANCED VERSION
-------------------------------------------------- */

// Default timezone
let currentZone = "Asia/Kolkata";
let currentMode = "digital";

// Elements
const dropdownBtn = document.getElementById("dropdownBtn");
const countryList = document.getElementById("countryList");
const clockEl = document.getElementById("clock");
const dateEl = document.getElementById("date");

const analogContainer = document.getElementById("analogContainer");
const analogClock = document.getElementById("analogClock");
const hourHand = document.querySelector(".hour-hand");
const minHand = document.querySelector(".minute-hand");
const secHand = document.querySelector(".second-hand");

const themeBtn = document.getElementById("themeToggle");
const modeButtons = document.querySelectorAll(".mode-btn");

/* --------------------------------------------------
   INITIALIZE ANALOG CLOCK MARKERS
-------------------------------------------------- */
function createClockMarkers() {
    for (let i = 0; i < 12; i++) {
        const marker = document.createElement('div');
        marker.className = i % 3 === 0 ? 'clock-marker major' : 'clock-marker';
        marker.style.transform = `rotate(${i * 30}deg)`;
        analogClock.insertBefore(marker, analogClock.firstChild);
    }
}

/* --------------------------------------------------
   DROPDOWN TOGGLE
-------------------------------------------------- */
dropdownBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isVisible = countryList.style.display === "block";
    countryList.style.display = isVisible ? "none" : "block";
});

// Close dropdown when clicking outside
document.addEventListener("click", (e) => {
    if (!countryList.contains(e.target) && e.target !== dropdownBtn) {
        countryList.style.display = "none";
    }
});

/* --------------------------------------------------
   COUNTRY SWITCHING
-------------------------------------------------- */
document.querySelectorAll(".country").forEach(country => {
    country.addEventListener("click", () => {
        currentZone = country.dataset.zone;

        // Update dropdown text
        dropdownBtn.textContent = country.textContent + " ▼";

        countryList.style.display = "none";

        // Immediate update
        updateDigitalClock();
        updateAnalogClock();
    });
});

/* --------------------------------------------------
   DIGITAL CLOCK
-------------------------------------------------- */
function updateDigitalClock() {
    const now = new Date(
        new Date().toLocaleString("en-US", { timeZone: currentZone })
    );

    const timeStr = now.toLocaleTimeString("en-US", {
        hour12: true,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    });

    clockEl.textContent = timeStr;

    const dateStr = now.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    });

    dateEl.textContent = dateStr;
}

/* --------------------------------------------------
   ANALOG CLOCK
-------------------------------------------------- */
function updateAnalogClock() {
    const now = new Date(
        new Date().toLocaleString("en-US", { timeZone: currentZone })
    );

    const seconds = now.getSeconds();
    const minutes = now.getMinutes();
    const hours = now.getHours();

    const secAngle = seconds * 6;
    const minAngle = minutes * 6 + seconds * 0.1;
    const hourAngle = (hours % 12) * 30 + minutes * 0.5;

    secHand.style.transform = `rotate(${secAngle}deg)`;
    minHand.style.transform = `rotate(${minAngle}deg)`;
    hourHand.style.transform = `rotate(${hourAngle}deg)`;
}

/* --------------------------------------------------
   MODE SWITCHING (Digital / Analog / Both)
-------------------------------------------------- */
function setClockMode(mode) {
    currentMode = mode;

    // Update active button state
    modeButtons.forEach(btn => {
        btn.classList.remove("active");
        if (btn.dataset.mode === mode) {
            btn.classList.add("active");
        }
    });

    // Update display
    if (mode === "digital") {
        clockEl.parentElement.style.display = "block";
        analogContainer.style.display = "none";
    } else if (mode === "analog") {
        clockEl.parentElement.style.display = "none";
        analogContainer.style.display = "block";
    } else {
        clockEl.parentElement.style.display = "block";
        analogContainer.style.display = "block";
    }
}

modeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        setClockMode(btn.dataset.mode);
    });
});

/* --------------------------------------------------
   THEME SWITCH (Light / Dark)
-------------------------------------------------- */
function initializeTheme() {
    const savedTheme = localStorage.getItem("theme");
    const isLight = savedTheme === "light";

    if (isLight) {
        document.body.classList.add("light");
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }
}

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");

    themeBtn.textContent = isLight ? "☀️" : "🌙";
    localStorage.setItem("theme", isLight ? "light" : "dark");
});

/* --------------------------------------------------
   UPDATE CLOCKS EVERY SECOND
-------------------------------------------------- */
setInterval(() => {
    updateDigitalClock();
    updateAnalogClock();
}, 1000);

/* --------------------------------------------------
   INITIALIZATION
-------------------------------------------------- */
function init() {
    createClockMarkers();
    initializeTheme();
    setClockMode("digital"); // Set default mode
    updateDigitalClock();
    updateAnalogClock();
}

// Start the clock
init();
