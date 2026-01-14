import { useEffect } from "react";

const MountMessage = () => {
  useEffect(() => {
    // This runs when the "book" is first opened
    console.log("Component mounted");
  }, []); // The empty array [] means "Only run once on start"

  return <h1>Hello</h1>;
};

export default MountMessage;