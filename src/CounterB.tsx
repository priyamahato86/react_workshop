import { useState } from "react";

function CounterB() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Counter B: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase B</button>
    </div>
  );
}

export default CounterB;