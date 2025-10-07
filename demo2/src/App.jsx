import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const handler = () => {
    setCount(count + 1);
  };
  return (
    <>
      {/* <button onClick={() => setCount(count + 1)}>Increment</button> */}
      <button onClick={handler}>Increment</button>
      <p>Count: {count}</p>
    </>
  );
}

export default App;
