function ChildComponent({ temperature }) {
  if (temperature === null) return null;

  const temp = temperature;

  // ❄️ Freezing / Cold
  if (temp < 0) {
    const snowflakes = Array.from({ length: 45 }, (_, i) => (
      <div
        key={i}
        className="snowflake"
        style={{
          left: `${Math.random() * 100}%`,
          animationDuration: `${4 + Math.random() * 5}s`,
          animationDelay: `${Math.random() * 6}s`,
          fontSize: `${10 + Math.random() * 18}px`,
          opacity: 0.6 + Math.random() * 0.4,
        }}
      >
        {['❄', '❅', '❆', '*'][Math.floor(Math.random() * 4)]}
      </div>
    ));
    return <div className="bg-layer">{snowflakes}</div>;
  }

  // 🔥 Very Hot
  if (temp > 35) {
    const fires = Array.from({ length: 35 }, (_, i) => (
      <div
        key={i}
        className="fire-drop"
        style={{
          left: `${Math.random() * 100}%`,
          animationDuration: `${1.2 + Math.random() * 2}s`,
          animationDelay: `${Math.random() * 3}s`,
          fontSize: `${14 + Math.random() * 22}px`,
        }}
      >
        🔥
      </div>
    ));
    return <div className="bg-layer">{fires}</div>;
  }

  // 🌸 Mild / Pleasant
  const petals = Array.from({ length: 28 }, (_, i) => (
    <div
      key={i}
      className="petal"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${20 + Math.random() * 80}%`,
        animationDuration: `${5 + Math.random() * 6}s`,
        animationDelay: `${Math.random() * 6}s`,
        fontSize: `${10 + Math.random() * 14}px`,
      }}
    >
      {['🌸', '🌿', '🍃', '🌼'][Math.floor(Math.random() * 4)]}
    </div>
  ));
  return <div className="bg-layer">{petals}</div>;
}

export default ChildComponent;