// App.jsx
import { useState } from "react";
import ChildComponent from "./components/ChildComponent"; // ✅ import it here
import "./App.css";

function App() {
  const [temperature, setTemperature] = useState("");
  const tempValue = parseFloat(temperature);

  const getWeatherCondition = (t) => {
    if (isNaN(t)) return null;
    if (t < 0) return "❄️ Freezing / Cold";
    if (t <= 20) return "🌬️ Cool";
    if (t <= 35) return "🌤️ Warm";
    return "🔥 Very Hot";
  };

  const condition = getWeatherCondition(tempValue);

  return (
    <div className="app-container">
      {/* Background animation */}
      <ChildComponent temperature={isNaN(tempValue) ? null : tempValue} />

      {/* UI Card */}
      <div className="card">
        <h1 className="card-title">Weather Temperature Checker</h1>
        <input
          type="number"
          className="temp-input"
          placeholder="Enter temperature in °C"
          value={temperature}
          onChange={(e) => setTemperature(e.target.value)}
        />
        {condition ? (
          <div className="status-message">
            <p className="condition-text">{condition}</p>
            <p className="temp-display">{tempValue}°C</p>
          </div>
        ) : (
          <p className="placeholder-text">
            Enter a temperature to see the weather condition
          </p>
        )}
      </div>
    </div>
  );
}

export default App;