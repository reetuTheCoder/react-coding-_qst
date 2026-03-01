import React from "react";
import ComponentB from "./ComponentB";

const ComponentA = ({user}) => {
  return (
    <div style={{background:"pink", padding:"20px"}}>
      <h1>ComponentA</h1>
      <p>User name:{user.name}</p>
      <ComponentB user={user}/>
    </div>
  );
}; 

export default ComponentA;
