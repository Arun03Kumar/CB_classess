import { useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";
import { Card, Button, InfoPanel } from "./components/SampleComponents";
import "./App.css";

function AppContent() {
  const [count, setCount] = useState(0);

  return (
    <div className="app">
      <header>
        <h1>🎨 Theme Toggle Demo</h1>
        <p>A simple React app that changes colors and themes</p>
      </header>

      <main>
        <ThemeToggle />

        <div className="content">
          <InfoPanel />

          <Card title="Counter Example">
            <div className="counter">
              <div className="count-number">{count}</div>
              <div className="buttons">
                <Button variant="primary" onClick={() => setCount(count + 1)}>
                  ➕ Add One
                </Button>
                <Button variant="secondary" onClick={() => setCount(count - 1)}>
                  ➖ Minus One
                </Button>
                <Button variant="outline" onClick={() => setCount(0)}>
                  🔄 Reset
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
