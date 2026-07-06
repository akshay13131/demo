import { useMemo, useState, useCallback } from "react";

export default function QuesOptimse() {
  const [num, setNum] = useState(1);
  const [count, setCount] = useState(0);

  const square = useMemo(() => {
    console.log("Calculating...");
    return num * num;
  }, [num]);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div>
      <h2>(memo) Square: {square}</h2>

      <input
        type="number"
        value={num}
        onChange={(e) => setNum(Number(e.target.value))}
      /> 

      <br />
      <br />

      <button onClick={increment}>Count: {count}</button>
    </div>
  );
}
