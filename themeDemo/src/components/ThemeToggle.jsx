import { useTheme } from "../context/ThemeContext";
import "./ThemeToggle.css";

const ThemeToggle = () => {
  const { isDarkMode, currentColor, colors, toggleDarkMode, changeColor } =
    useTheme();

  return (
    <div className="theme-controls">
      <div className="theme-section">
        <h3>Theme Mode</h3>
        <button className="mode-toggle" onClick={toggleDarkMode}>
          <span className="mode-icon">{isDarkMode ? "🌙" : "☀️"}</span>
          <span className="mode-text">
            {isDarkMode ? "Dark" : "Light"} Mode
          </span>
        </button>
      </div>

      <div className="theme-section">
        <h3>Choose Color</h3>
        <div className="color-options">
          {/* The Object.entries() method takes an object
              and returns an array of arrays [[key1, object1], [key2, object2] ...] */}
          {Object.entries(colors).map(([colorKey, colorData]) => (
            <button
              key={colorKey}
              className={`color-button ${
                currentColor === colorKey ? "active" : ""
              }`}
              onClick={() => changeColor(colorKey)}
              style={{ backgroundColor: colorData.primary }}
            >
              {colorData.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ThemeToggle;
