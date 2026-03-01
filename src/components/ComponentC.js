import React from "react";

const ComponentC = ({ user }) => {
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
