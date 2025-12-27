import { useState } from "react";

function ClickMessage() {
  const [message, setMessage] = useState("Nothing clicked yet");

  return (
    <div>
      <p>{message}</p>
      <button onClick={() => setMessage("Button clicked!")}>
        Click Me
      </button>
    </div>
  );
}

export default ClickMessage;
