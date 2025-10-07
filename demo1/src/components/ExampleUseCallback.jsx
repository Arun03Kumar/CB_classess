import React, { useState, useCallback } from "react";

const Button = React.memo(({ onClick, children }) => {
  console.log("Button rendered!");
  return <button onClick={onClick}>{children}</button>;
});

function ParentComponent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("Hello");

  // Without useCallback:
  // const handleClick = () => {
  //   setCount(count + 1);
  // };

  // With useCallback:
  const handleClick = useCallback(() => {
    setCount(count + 1);
  }, [count]);

  return (
    <div>
      <h1>Count: {count}</h1>

      {/* Input changes 'text' state, causing ParentComponent to re-render */}
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type to re-render parent"
      />

      <Button onClick={handleClick}>Increment</Button>
    </div>
  );
}

export default ParentComponent;
