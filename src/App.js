import React from "react";
import { useState } from "react";
import "./App.css";
import ComponentA from "./components/ComponentA";

export const UserContext = React.createContext();

function App() {
  const [user, setUser] = useState({
    name: "reetu",
    age: 20,
  });
  return (
    <UserContext.Provider value={{user}}>
      <div className="App">
        <ComponentA/>
      </div>
    </UserContext.Provider>
  );
}

export default App;
