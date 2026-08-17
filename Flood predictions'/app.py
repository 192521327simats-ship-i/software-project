from flask import Flask, render_template, request, redirect, url_for, session, jsonify
from datetime import datetime
import random

app = Flask(__name__)

# Secret key for login session
app.secret_key = "smart_water_reservoir_secret_key"


# =========================================================
# SAMPLE USER LOGIN DETAILS
# =========================================================

USERNAME = "admin"
PASSWORD = "admin123"


# =========================================================
# RESERVOIR DATA
# =========================================================

reservoir_data = {
    "name": "Smart Water Reservoir",
    "capacity": 10000,
    "water_level": 72,
    "rainfall": 42,
    "inflow": 280,
    "outflow": 160,
    "temperature": 28,
    "humidity": 74,
    "status": "Safe"
}


# =========================================================
# ALERT DATA
# =========================================================

alerts_data = [
    {
        "type": "success",
        "title": "Reservoir Level Normal",
        "message": "Current water level is within the safe operating range.",
        "time": "Today, 09:30 AM"
    },
    {
        "type": "warning",
        "title": "Rainfall Monitoring",
        "message": "Rainfall level is being continuously monitored.",
        "time": "Today, 09:15 AM"
    }
]


# =========================================================
# PREDICTION HISTORY
# =========================================================

prediction_history = [
    {
        "date": "2026-08-17",
        "rainfall": "42 mm",
        "water_level": "72%",
        "prediction": "Low Risk"
    },
    {
        "date": "2026-08-16",
        "rainfall": "58 mm",
        "water_level": "76%",
        "prediction": "Medium Risk"
    }
]


# =========================================================
# HOME PAGE
# =========================================================

@app.route("/")
def index():
    return render_template(
        "index.html",
        reservoir=reservoir_data
    )


# =========================================================
# LOGIN PAGE
# =========================================================

@app.route("/login", methods=["GET", "POST"])
def login():

    error = None

    if request.method == "POST":

        username = request.form.get("username")
        password = request.form.get("password")

        if username == USERNAME and password == PASSWORD:

            session["logged_in"] = True
            session["username"] = username

            return redirect(url_for("dashboard"))

        else:

            error = "Invalid username or password."

    return render_template(
        "login.html",
        error=error
    )


# =========================================================
# LOGIN CHECK
# =========================================================

def check_login():

    return session.get("logged_in", False)


# =========================================================
# DASHBOARD
# =========================================================

@app.route("/dashboard")
def dashboard():

    if not check_login():
        return redirect(url_for("login"))

    update_reservoir_data()

    return render_template(
        "dashboard.html",
        reservoir=reservoir_data,
        username=session.get("username")
    )


# =========================================================
# RESERVOIR PAGE
# =========================================================

@app.route("/reservoir")
def reservoir():

    if not check_login():
        return redirect(url_for("login"))

    return render_template(
        "reservoir.html",
        reservoir=reservoir_data
    )


# =========================================================
# FLOOD PREDICTION PAGE
# =========================================================

@app.route("/prediction")
def prediction():

    if not check_login():
        return redirect(url_for("login"))

    prediction = calculate_prediction()

    return render_template(
        "prediction.html",
        reservoir=reservoir_data,
        prediction=prediction,
        history=prediction_history
    )


# =========================================================
# ALERTS PAGE
# =========================================================

@app.route("/alerts")
def alerts():

    if not check_login():
        return redirect(url_for("login"))

    return render_template(
        "alerts.html",
        alerts=alerts_data
    )


# =========================================================
# REPORTS PAGE
# =========================================================

@app.route("/reports")
def reports():

    if not check_login():
        return redirect(url_for("login"))

    return render_template(
        "reports.html",
        reservoir=reservoir_data,
        history=prediction_history
    )


# =========================================================
# LOGOUT
# =========================================================

@app.route("/logout")
def logout():

    session.clear()

    return redirect(url_for("login"))


# =========================================================
# UPDATE RESERVOIR DATA
# =========================================================

def update_reservoir_data():

    # Simulated sensor values

    reservoir_data["water_level"] = random.randint(60, 85)

    reservoir_data["rainfall"] = random.randint(20, 80)

    reservoir_data["inflow"] = random.randint(150, 400)

    reservoir_data["outflow"] = random.randint(80, 250)

    reservoir_data["temperature"] = random.randint(25, 35)

    reservoir_data["humidity"] = random.randint(60, 90)

    # Determine status

    level = reservoir_data["water_level"]

    if level >= 90:

        reservoir_data["status"] = "Critical"

    elif level >= 80:

        reservoir_data["status"] = "High"

    elif level >= 50:

        reservoir_data["status"] = "Safe"

    else:

        reservoir_data["status"] = "Low"


# =========================================================
# FLOOD PREDICTION
# =========================================================

def calculate_prediction():

    water_level = reservoir_data["water_level"]

    rainfall = reservoir_data["rainfall"]

    if water_level >= 90 or rainfall >= 80:

        risk = "Critical Risk"

    elif water_level >= 80 or rainfall >= 60:

        risk = "High Risk"

    elif water_level >= 70 or rainfall >= 40:

        risk = "Medium Risk"

    else:

        risk = "Low Risk"

    return risk


# =========================================================
# API - GET RESERVOIR DATA
# =========================================================

@app.route("/api/reservoir")
def api_reservoir():

    update_reservoir_data()

    return jsonify({
        "name": reservoir_data["name"],
        "capacity": reservoir_data["capacity"],
        "water_level": reservoir_data["water_level"],
        "rainfall": reservoir_data["rainfall"],
        "inflow": reservoir_data["inflow"],
        "outflow": reservoir_data["outflow"],
        "temperature": reservoir_data["temperature"],
        "humidity": reservoir_data["humidity"],
        "status": reservoir_data["status"],
        "updated_at": datetime.now().strftime(
            "%Y-%m-%d %H:%M:%S"
        )
    })


# =========================================================
# API - FLOOD PREDICTION
# =========================================================

@app.route("/api/prediction")
def api_prediction():

    prediction = calculate_prediction()

    return jsonify({
        "water_level": reservoir_data["water_level"],
        "rainfall": reservoir_data["rainfall"],
        "prediction": prediction
    })


# =========================================================
# API - SYSTEM STATUS
# =========================================================

@app.route("/api/status")
def api_status():

    return jsonify({
        "system": "Online",
        "reservoir": reservoir_data["status"],
        "last_updated": datetime.now().strftime(
            "%Y-%m-%d %H:%M:%S"
        )
    })


# =========================================================
# API - SIMULATE SENSOR
# =========================================================

@app.route("/api/simulate")
def api_simulate():

    update_reservoir_data()

    prediction = calculate_prediction()

    return jsonify({
        "success": True,
        "water_level": reservoir_data["water_level"],
        "rainfall": reservoir_data["rainfall"],
        "inflow": reservoir_data["inflow"],
        "outflow": reservoir_data["outflow"],
        "temperature": reservoir_data["temperature"],
        "humidity": reservoir_data["humidity"],
        "status": reservoir_data["status"],
        "prediction": prediction
    })


# =========================================================
# APPLICATION START
# =========================================================

if __name__ == "__main__":

    app.run(
        debug=True,
        host="0.0.0.0",
        port=5000
    )