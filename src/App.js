import { useState } from "react";
import "./App.css";
import ComponentA from "./components/ComponentA";


function App() {
  const [user, setUser] = useState({
    name: "reetu",
    age: 20,
  });
  return (
    <div className="App">
      <ComponentA user={user} />
    </div>
  );
}

export default App;
