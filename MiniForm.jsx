import { useState } from "react";

function MiniForm() {
  const [name, setName] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    alert("Submitted: " + name);
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Your name"
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
}

export default MiniForm;
