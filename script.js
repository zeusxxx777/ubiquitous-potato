// Tracker
const latElement = document.getElementById("latitude");
const lonElement = document.getElementById("longitude");
const refreshBtn = document.getElementById("refresh");

async function getISSPosition() {
    try {
        const response = await fetch("http://api.open-notify.org/iss-now.json");
        const data = await response.json();
        const { latitude, longitude } = data.iss_position;
        latElement.textContent = `Latitude: ${latitude}`;
        lonElement.textContent = `Longitude: ${longitude}`;
    } catch (error) {
        latElement.textContent = "Latitude: Error";
        lonElement.textContent = "Longitude: Error";
        console.error(error);
    }
}

refreshBtn.addEventListener("click", getISSPosition);
getISSPosition();

// Tabs
function showTab(tabId) {
    const tabs = document.querySelectorAll(".tab-content");
    tabs.forEach(tab => tab.style.display = "none");
    document.getElementById(tabId).style.display = "block";
}

// Quiz
function checkAnswer(button, status) {
    const result = document.getElementById("quiz-result");
    if(status === 'correct') {
        result.textContent = "✅ Correct!";
        result.style.color = "lime";
    } else {
        result.textContent = "❌ Wrong! Try again.";
        result.style.color = "red";
    }
}
