import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(5);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increase as u can 
      </button>
      <button onClick={() => setCount(count - 1)}>
        Decrease as u can 
      </button>
    </div>
  );
}

export default Counter;
