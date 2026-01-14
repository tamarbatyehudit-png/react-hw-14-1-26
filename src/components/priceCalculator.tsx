import { useState, useEffect } from "react";

const PriceCalculator = () => {
  const [price, setPrice] = useState(10);
  const [quantity, setQuantity] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    // This logic runs whenever price OR quantity changes
    setTotal(price * quantity);
    console.log("Recalculating total...");
  }, [price, quantity]); // <--- Multiple dependencies in the array!

  return (
    <div style={{ border: "1px solid blue", padding: "20px", marginTop: "20px" }}>
      <h2>Total Price Exercise</h2>
      <div>
        <label>Price: </label>
        <input 
          type="number" 
          value={price} 
          onChange={(e) => setPrice(Number(e.target.value))} 
        />
      </div>
      <div style={{ marginTop: "10px" }}>
        <label>Quantity: </label>
        <input 
          type="number" 
          value={quantity} 
          onChange={(e) => setQuantity(Number(e.target.value))} 
        />
      </div>
      <h3>Total: ${total}</h3>
    </div>
  );
};

export default PriceCalculator;