import { useEffect, useState } from "react";

function Demo() {
  const [count, setCount] = useState(0);

//   useEffect(() => {
//   console.log("useEffect running");
// });

// useEffect(() => {
//   console.log("useEffect running");
// }, []);

useEffect(() => {
  console.log("useEffect running");
}, [count]);

  console.log("Render happening");

  return (
    <div style={{ padding: "20px" }}>
      <h1>Count: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default Demo;