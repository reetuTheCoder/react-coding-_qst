import React, { useContext } from "react";
import ComponentB from "./ComponentB";
import { UserContext } from "../App";

const ComponentA = () => {

    const {user} = useContext(UserContext);

    console.log("user111111111", user);
    
  return (
    <div style={{background:"pink", padding:"20px"}}>
      <h1>ComponentA</h1>
      <p>User name:{user.name}</p>
      <ComponentB/>
    </div>
  );
}; 

export default ComponentA;
