import { useState } from "react";

function InputDisplay() {
  const [text, setText] = useState("");

  return (
    <div>
      <input
        type="text"
        placeholder="Type something"
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={() => alert(text)}>
        Show Alert
      </button>
    </div>
  );
}

export default InputDisplay;
