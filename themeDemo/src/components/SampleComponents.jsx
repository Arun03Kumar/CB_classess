import { useTheme } from "../context/ThemeContext";
import "./SampleComponents.css";

export const Card = ({ title, children }) => {
  return (
    <div className="card">
      {title && <h4 className="card-title">{title}</h4>}
      <div className="card-content">{children}</div>
    </div>
  );
};

export const Button = ({ variant = "primary", children, ...props }) => {
  return (
    <button className={`button ${variant}`} {...props}>
      {children}
    </button>
  );
};

export const InfoPanel = () => {
  const { isDarkMode, currentColor, colors } = useTheme();

  return (
    <Card title="Current Theme Info">
      <div className="info-list">
        <div className="info-item">
          <strong>Mode:</strong>
          <span>{isDarkMode ? "🌙 Dark" : "☀️ Light"}</span>
        </div>
        <div className="info-item">
          <strong>Color:</strong>
          <span>{colors[currentColor].name}</span>
        </div>
        <div className="info-item">
          <strong>Primary Color:</strong>
          <div
            className="color-box"
            style={{ backgroundColor: colors[currentColor].primary }}
          />
        </div>
      </div>
    </Card>
  );
};
