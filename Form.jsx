import { useState } from "react";

function Form() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  return (
    <div>
      <h3>Simple Form</h3>

      <input
        type="text"
        placeholder="Enter your full name"
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Enter your age"
        onChange={(e) => setAge(e.target.value)}
      />


      <p>You typed: Hello,{name} and your age is {age}</p>
    </div>
  );
}

export default Form;
