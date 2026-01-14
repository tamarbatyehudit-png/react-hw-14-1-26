import { useState, useEffect } from "react";

const WindowWidth = () => {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    // 1. Define the action
    const handleResize = () => {
      setWidth(window.innerWidth);
      console.log("Window resized to:", window.innerWidth);
    };
    
    // 2. Start listening (Mount)
    window.addEventListener("resize", handleResize);

    // 3. The Cleanup (Unmount)
    return () => {
      window.removeEventListener("resize", handleResize);
      console.log("Cleanup: Stopped listening to resize.");
    };
  }, []); // Empty array because we only set up the listener ONCE

  return (
    <div style={{ padding: "10px", backgroundColor: "#f9f9f9", borderRadius: "8px" }}>
      <p>Current width: <strong>{width}px</strong></p>
    </div>
  );
};

export default WindowWidth;