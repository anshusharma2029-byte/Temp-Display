import { useState, useEffect } from "react";
import ChildComponent from "./components/ChildComponent";
import "./App.css";

// ── Theme definitions ───────────────────────────────────────────────────────
const THEMES = {
  blizzard: {
    bg: "#050d1a",
    orb1: "#0a2a6e",
    orb2: "#071a50",
    cardGlow: "rgba(80, 130, 255, 0.18)",
    sliderTrack: "linear-gradient(to right, #1a3a8f, #4a7fff)",
    accent: "#7eb8f7",
    icon: "🌨️",
    label: "Blizzard Cold",
    feels: "Dangerously cold — stay indoors.",
  },
  cold: {
    bg: "#060f1e",
    orb1: "#1a3f7a",
    orb2: "#0d2550",
    cardGlow: "rgba(60, 120, 220, 0.2)",
    sliderTrack: "linear-gradient(to right, #1e4d8c, #5a9fff)",
    accent: "#6aabf0",
    icon: "🧊",
    label: "Very Cold",
    feels: "Wrap up well — frost is likely.",
  },
  cool: {
    bg: "#060f0e",
    orb1: "#0b3d38",
    orb2: "#072a27",
    cardGlow: "rgba(40, 180, 160, 0.18)",
    sliderTrack: "linear-gradient(to right, #0d4f4a, #3dcfbe)",
    accent: "#3ecfc0",
    icon: "🌬️",
    label: "Cool & Breezy",
    feels: "A light jacket will do nicely.",
  },
  pleasant: {
    bg: "#080f08",
    orb1: "#163d16",
    orb2: "#0d280d",
    cardGlow: "rgba(70, 190, 70, 0.18)",
    sliderTrack: "linear-gradient(to right, #1a5c1a, #5dcc5d)",
    accent: "#5dcc5d",
    icon: "🌤️",
    label: "Pleasant Weather",
    feels: "Perfect day to head outside.",
  },
  warm: {
    bg: "#120e00",
    orb1: "#4a3900",
    orb2: "#332800",
    cardGlow: "rgba(220, 175, 40, 0.2)",
    sliderTrack: "linear-gradient(to right, #5c4800, #f0c830)",
    accent: "#f0c830",
    icon: "☀️",
    label: "Warm & Sunny",
    feels: "Stay hydrated. Don't forget sunscreen.",
  },
  hot: {
    bg: "#130600",
    orb1: "#5c2000",
    orb2: "#3d1500",
    cardGlow: "rgba(240, 110, 30, 0.22)",
    sliderTrack: "linear-gradient(to right, #6b2a00, #ff7030)",
    accent: "#ff7030",
    icon: "🔥",
    label: "It's Hot!",
    feels: "Drink water. Avoid direct sun.",
  },
  scorching: {
    bg: "#140000",
    orb1: "#6a0000",
    orb2: "#460000",
    cardGlow: "rgba(255, 50, 50, 0.25)",
    sliderTrack: "linear-gradient(to right, #7a0000, #ff3030)",
    accent: "#ff4444",
    icon: "🌋",
    label: "Scorching Heat",
    feels: "Extreme heat warning! Stay cool.",
  },
};

function getThemeKey(celsius) {
  if (celsius < -15) return "blizzard";
  if (celsius < 5)   return "cold";
  if (celsius < 15)  return "cool";
  if (celsius < 25)  return "pleasant";
  if (celsius < 33)  return "warm";
  if (celsius < 42)  return "hot";
  return "scorching";
}

function toFahrenheit(c) {
  return Math.round(c * 9 / 5 + 32);
}

function toCelsius(f) {
  return (f - 32) * 5 / 9;
}

// ── Component ───────────────────────────────────────────────────────────────
function App() {
  const [inputVal, setInputVal] = useState("");
  const [unit, setUnit] = useState("C");
  const [error, setError] = useState("");
  const [celsius, setCelsius] = useState(null);

  // Current theme based on celsius
  const themeKey = celsius !== null ? getThemeKey(celsius) : null;
  const theme = themeKey ? THEMES[themeKey] : null;

  // Sync background color on theme change
  useEffect(() => {
    document.body.style.background = theme ? theme.bg : "#080c14";
  }, [theme]);

  // ── Input handler ──────────────────────────────────────────────────────
  function handleInput(raw) {
    setInputVal(raw);
    setError("");

    if (raw === "" || raw === "-") {
      setCelsius(null);
      return;
    }

    const num = parseFloat(raw);
    if (isNaN(num)) {
      setError("Please enter a valid number.");
      setCelsius(null);
      return;
    }

    const c = unit === "F" ? toCelsius(num) : num;

    if (c < -100 || c > 100) {
      setError("Temperature out of realistic range (−100 to 100 °C).");
      setCelsius(null);
      return;
    }

    setCelsius(c);
  }

  // ── Slider handler ─────────────────────────────────────────────────────
  function handleSlider(val) {
    const c = parseFloat(val);
    setCelsius(c);
    setError("");
    setInputVal(unit === "F" ? String(toFahrenheit(c)) : String(c));
  }

  // ── Unit toggle ────────────────────────────────────────────────────────
  function toggleUnit(u) {
    if (u === unit) return;
    setUnit(u);
    if (celsius !== null) {
      setInputVal(
        u === "F" ? String(toFahrenheit(celsius)) : String(Math.round(celsius))
      );
    }
  }

  // ── Display values ─────────────────────────────────────────────────────
  const displayMain =
    celsius !== null
      ? unit === "F"
        ? `${toFahrenheit(celsius)}°F`
        : `${Math.round(celsius)}°C`
      : null;

  const displayAlt =
    celsius !== null
      ? unit === "F"
        ? `${Math.round(celsius)}°C`
        : `${toFahrenheit(celsius)}°F`
      : null;

  const sliderVal = celsius !== null ? Math.min(60, Math.max(-50, Math.round(celsius))) : 0;

  // ── Render ─────────────────────────────────────────────────────────────
  return (
    <div
      className="app-container"
      style={{ background: theme ? theme.bg : "#080c14" }}
    >
      {/* Animated background particles */}
      <ChildComponent temperature={celsius} />

      {/* Ambient orbs */}
      <div
        className="bg-orb bg-orb-1"
        style={{ background: theme ? theme.orb1 : "transparent", opacity: theme ? 0.5 : 0 }}
      />
      <div
        className="bg-orb bg-orb-2"
        style={{ background: theme ? theme.orb2 : "transparent", opacity: theme ? 0.4 : 0 }}
      />

      {/* Card */}
      <div
        className="card"
        style={{
          boxShadow: theme ? `0 0 80px ${theme.cardGlow}, inset 0 1px 0 rgba(255,255,255,0.08)` : "none",
          borderColor: theme ? theme.cardGlow : "rgba(255,255,255,0.1)",
        }}
      >
        {/* Icon */}
        <div
          className="icon-ring"
          style={{
            background: theme ? theme.cardGlow : "rgba(255,255,255,0.04)",
            borderColor: theme ? theme.cardGlow : "rgba(255,255,255,0.1)",
          }}
        >
          {theme ? theme.icon : "🌡️"}
        </div>

        {/* Headings */}
        <p className="card-eyebrow">Weather checker</p>
        <h1
          className="card-title"
          style={{ color: theme ? theme.accent : "#ffffff" }}
        >
          {theme ? theme.label : "Temperature Checker"}
        </h1>

        {/* Unit toggle */}
        <div className="unit-toggle">
          <button
            className={`unit-btn ${unit === "C" ? "active" : ""}`}
            onClick={() => toggleUnit("C")}
          >
            °C Celsius
          </button>
          <button
            className={`unit-btn ${unit === "F" ? "active" : ""}`}
            onClick={() => toggleUnit("F")}
          >
            °F Fahrenheit
          </button>
        </div>

        {/* Input */}
        <div className="input-wrap">
          <input
            type="number"
            className="temp-input"
            placeholder={unit === "C" ? "e.g. 22" : "e.g. 72"}
            value={inputVal}
            onChange={(e) => handleInput(e.target.value)}
            style={{
              borderColor: error
                ? "rgba(255,100,100,0.5)"
                : theme
                ? theme.cardGlow
                : "rgba(255,255,255,0.14)",
            }}
          />
          <span className="unit-badge">°{unit}</span>
        </div>

        {/* Slider */}
        <input
          type="range"
          className="temp-slider"
          min="-50"
          max="60"
          step="1"
          value={sliderVal}
          onChange={(e) => handleSlider(e.target.value)}
          style={{
            background: theme
              ? theme.sliderTrack
              : "rgba(255,255,255,0.1)",
          }}
        />
        <div className="slider-labels">
          <span>−50°C</span>
          <span>0°C</span>
          <span>+60°C</span>
        </div>

        {/* Error */}
        {error && <p className="error-msg">{error}</p>}

        {/* Result */}
        {celsius !== null && theme ? (
          <div
            className="result-box"
            key={themeKey}
            style={{ borderColor: theme.cardGlow }}
          >
            <p
              className="condition-label"
              style={{ color: theme.accent }}
            >
              {theme.icon}&nbsp;&nbsp;{theme.label}
            </p>
            <p className="feels-like">{theme.feels}</p>
            <p
              className="temp-display-big"
              style={{ color: theme.accent }}
            >
              {displayMain}
            </p>
            <p className="temp-alt">also {displayAlt}</p>
          </div>
        ) : (
          !error && (
            <p className="placeholder-text">
              Type a temperature or drag the slider
            </p>
          )
        )}
      </div>
    </div>
  );
}

export default App;