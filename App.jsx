import Welcome from "./Welcome";
import Message from "./Message";
import Counter from "./Counter";
import Form from "./Form";
import ClickMessage from "./ClickMessage";
import ToggleText from "./ToggleText";
import MiniForm from "./MiniForm";

function App() {
  return (
    <div>
      <h1>Hello React 👋</h1>

      <Welcome name="Teju" />

      <hr />

      <Counter />

      <hr />

      <Form />

      <hr />

      <Message />
     
      <hr />

      <ClickMessage />

      <hr />

      <ToggleText />


      <hr />
      <MiniForm />

    </div>
  );
}

export default App;
