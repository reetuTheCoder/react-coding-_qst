import React, { useContext } from "react";
import { UserContext } from "../App";

const ComponentC = () => {
  const {user} = useContext(UserContext)
  console.log("user", user);

  return (
    <div style={{ background: "lightgreen", padding: "20px" }}>
      <h1>ComponentC</h1>
      <p>User name:{user.name}</p>
      <p>User Age:{user.age}</p>
    </div>
  );
};

export default ComponentC;
