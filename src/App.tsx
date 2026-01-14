

 import "./App.css";
import { useState } from "react";

// 1. Imports at the very top
import MountMessage from "./components/hello"
import CounterLogger from "./components/counter"
import PriceCalculator from "./components/priceCalculator";
import WindowWidth from "./components/windowWidth.tsx";
import UserChild from "./components/userChild";

function App() {
  // We need this state for the final UserChild exercise
  const [currentId, setCurrentId] = useState(1);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>React Homework Gallery</h1>
      <hr />

      {/* Exercise 1: Mount */}
      <section style={{ marginBottom: "40px" }}>
        <h3>1. Mount Message (Check Console)</h3>
        <MountMessage />
      </section>

      {/* Exercise 2: State Counter */}
      <section style={{ marginBottom: "40px" }}>
        <h3>2. Counter Logger</h3>
        <CounterLogger />
      </section>

      {/* Exercise 3: Price Calculation */}
      <section style={{ marginBottom: "40px" }}>
        <h3>3. Price Calculator</h3>
        <PriceCalculator />
      </section>

      {/* Exercise 4: Window Resize (Cleanup) */}
      <section style={{ marginBottom: "40px" }}>
        <h3>4. Window Width Listener</h3>
        <WindowWidth />
      </section>

      {/* Exercise 5: Prop Change */}
      <section style={{ marginBottom: "40px" }}>
        <h3>5. Prop Change (Parent to Child)</h3>
        <button onClick={() => setCurrentId(currentId + 1)}>
          Switch to User #{currentId + 1}
        </button>
        <UserChild userId={currentId} />
      </section>
    </div>
  );
}

export default App;