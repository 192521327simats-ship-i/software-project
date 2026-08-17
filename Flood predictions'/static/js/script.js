/* =========================================================
   SMART WATER RESERVOIR MONITORING SYSTEM
   COMPLETE JAVASCRIPT
========================================================= */


/* =========================================================
   PAGE LOAD
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    console.log(
        "Smart Water Reservoir Monitoring System Loaded"
    );

    initializeNavigation();

    initializeButtons();

    initializeForms();

    initializeDashboard();

    initializeAutoRefresh();

});


/* =========================================================
   NAVIGATION
========================================================= */

function initializeNavigation() {

    const links = document.querySelectorAll("a");

    links.forEach(function (link) {

        link.addEventListener("click", function () {

            console.log(
                "Opening:",
                link.getAttribute("href")
            );

        });

    });

}


/* =========================================================
   BUTTONS
========================================================= */

function initializeButtons() {

    const buttons =
        document.querySelectorAll(".action-button");

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            showNotification(
                "System action completed successfully."
            );

        });

    });

}


/* =========================================================
   LOGIN FORM
========================================================= */

function initializeForms() {

    const forms =
        document.querySelectorAll("form");

    forms.forEach(function (form) {

        form.addEventListener("submit", function () {

            const submitButton =
                form.querySelector("button[type='submit']");

            if (submitButton) {

                submitButton.innerText =
                    "Processing...";

            }

        });

    });

}


/* =========================================================
   DASHBOARD
========================================================= */

function initializeDashboard() {

    const dashboard =
        document.querySelector(".dashboard-page");

    if (!dashboard) {
        return;
    }

    console.log(
        "Dashboard detected."
    );

    loadReservoirData();

}


/* =========================================================
   LOAD RESERVOIR DATA
========================================================= */

async function loadReservoirData() {

    try {

        const response =
            await fetch("/api/reservoir");

        if (!response.ok) {
            throw new Error(
                "Unable to retrieve reservoir data."
            );
        }

        const data =
            await response.json();

        updateDashboard(data);

    }

    catch (error) {

        console.error(
            "Reservoir API Error:",
            error
        );

    }

}


/* =========================================================
   UPDATE DASHBOARD
========================================================= */

function updateDashboard(data) {

    updateElement(
        "water-level",
        data.water_level + "%"
    );

    updateElement(
        "rainfall",
        data.rainfall + " mm"
    );

    updateElement(
        "inflow",
        data.inflow + " m³/h"
    );

    updateElement(
        "outflow",
        data.outflow + " m³/h"
    );

    updateElement(
        "temperature",
        data.temperature + "°C"
    );

    updateElement(
        "humidity",
        data.humidity + "%"
    );

    updateElement(
        "reservoir-status",
        data.status
    );

    updateProgressBar(
        data.water_level
    );

    updateStatusClass(
        data.status
    );

}


/* =========================================================
   UPDATE HTML ELEMENT
========================================================= */

function updateElement(id, value) {

    const element =
        document.getElementById(id);

    if (element) {

        element.textContent = value;

    }

}


/* =========================================================
   UPDATE PROGRESS BAR
========================================================= */

function updateProgressBar(level) {

    const progress =
        document.querySelector(".progress-fill");

    if (!progress) {
        return;
    }

    progress.style.width =
        level + "%";

}


/* =========================================================
   UPDATE STATUS
========================================================= */

function updateStatusClass(status) {

    const statusElements =
        document.querySelectorAll(
            ".status-badge"
        );

    statusElements.forEach(function (element) {

        element.classList.remove(
            "safe",
            "medium",
            "high",
            "critical"
        );

        const value =
            status.toLowerCase();

        if (value === "safe") {

            element.classList.add("safe");

        }

        else if (value === "medium") {

            element.classList.add("medium");

        }

        else if (value === "high") {

            element.classList.add("high");

        }

        else if (value === "critical") {

            element.classList.add("critical");

        }

    });

}


/* =========================================================
   AUTO REFRESH
========================================================= */

function initializeAutoRefresh() {

    const dashboard =
        document.querySelector(".dashboard-page");

    if (!dashboard) {
        return;
    }

    setInterval(function () {

        loadReservoirData();

    }, 10000);

}


/* =========================================================
   FLOOD PREDICTION
========================================================= */

async function getPrediction() {

    try {

        const response =
            await fetch("/api/prediction");

        if (!response.ok) {
            throw new Error(
                "Prediction request failed."
            );
        }

        const data =
            await response.json();

        displayPrediction(data);

    }

    catch (error) {

        console.error(
            "Prediction Error:",
            error
        );

        showNotification(
            "Unable to get prediction."
        );

    }

}


/* =========================================================
   DISPLAY PREDICTION
========================================================= */

function displayPrediction(data) {

    const result =
        document.querySelector(
            ".prediction-result"
        );

    if (!result) {
        return;
    }

    result.textContent =
        data.prediction;

    const prediction =
        data.prediction.toLowerCase();

    result.classList.remove(
        "safe",
        "medium",
        "high",
        "critical"
    );

    if (prediction.includes("low")) {

        result.classList.add("safe");

    }

    else if (prediction.includes("medium")) {

        result.classList.add("medium");

    }

    else if (prediction.includes("high")) {

        result.classList.add("high");

    }

    else if (prediction.includes("critical")) {

        result.classList.add("critical");

    }

}


/* =========================================================
   SIMULATION
========================================================= */

async function runSimulation() {

    showNotification(
        "Running reservoir simulation..."
    );

    try {

        const response =
            await fetch("/api/simulate");

        if (!response.ok) {

            throw new Error(
                "Simulation failed."
            );

        }

        const data =
            await response.json();

        updateDashboard(data);

        showNotification(
            "Simulation completed successfully."
        );

    }

    catch (error) {

        console.error(
            "Simulation Error:",
            error
        );

        showNotification(
            "Simulation could not be completed."
        );

    }

}


/* =========================================================
   SYSTEM STATUS
========================================================= */

async function checkSystemStatus() {

    try {

        const response =
            await fetch("/api/status");

        const data =
            await response.json();

        console.log(
            "System:",
            data.system
        );

        console.log(
            "Reservoir:",
            data.reservoir
        );

    }

    catch (error) {

        console.error(
            "Status Error:",
            error
        );

    }

}


/* =========================================================
   NOTIFICATION
========================================================= */

function showNotification(message) {

    let notification =
        document.querySelector(
            ".system-notification"
        );

    if (!notification) {

        notification =
            document.createElement("div");

        notification.className =
            "system-notification";

        document.body.appendChild(
            notification
        );

    }

    notification.textContent =
        message;

    notification.classList.add(
        "show"
    );

    setTimeout(function () {

        notification.classList.remove(
            "show"
        );

    }, 3000);

}


/* =========================================================
   WATER LEVEL COLOR
========================================================= */

function getWaterLevelStatus(level) {

    if (level >= 90) {

        return "Critical";

    }

    if (level >= 80) {

        return "High";

    }

    if (level >= 70) {

        return "Medium";

    }

    return "Safe";

}


/* =========================================================
   DATE AND TIME
========================================================= */

function updateDateTime() {

    const element =
        document.getElementById(
            "current-time"
        );

    if (!element) {
        return;
    }

    const now =
        new Date();

    element.textContent =
        now.toLocaleString();

}

setInterval(
    updateDateTime,
    1000
);

updateDateTime();


/* =========================================================
   CONSOLE MESSAGE
========================================================= */

console.log(
    "SmartReservoir JavaScript initialized successfully."
);