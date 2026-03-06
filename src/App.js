import logo from "./logo.svg";
import "./App.css";
import DebounceComp from "./DebounceComp";
import UsersComp from "./UsersComp";
import Todos from "./Components/Todos";

function App() {
  return (
    <div className="App">
      {/* <DebounceComp/> */}

      <UsersComp />

      <Todos/>
    </div>
  );
}

export default App;
