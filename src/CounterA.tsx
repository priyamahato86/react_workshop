import { useState } from "react";
import useCounter from "./useCounter";

function CounterA() {
  //const [count, setCount] = useState(0);

 const { count, increment } = useCounter();

  return (
    <div>
      <h2>Counter A: {count}</h2>
      <button onClick={increment}>Increase A</button>
    </div>

    // <div>
    //   <h2>Counter A: {count}</h2>
    //   <button onClick={() => setCount(count + 1)}>Increase A</button>
    // </div>
  );
}

export default CounterA;