import { useState, useEffect } from "react";

const CounterLogger = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // This will run at the start AND every time you click the button
    console.log("The count is now:", count);
  }, [count]); // <--- The "Watcher" is focused on 'count'

  return (
    <div style={{ border: "1px solid #ccc", padding: "20px", marginTop: "20px" }}>
      <h2>Counter Exercise</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Add +1</button>
    </div>
  );
};

export default CounterLogger;