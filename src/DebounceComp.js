import React, { useEffect, useState } from "react";

let users = [
  "reetu",
  "geeta",
  "sunita",
  "shivanya",
  "shivi",
  "shivi",
  "roshni",
];
const DebounceComp = () => {
  const [searchQry, setSearchQry] = useState("");
  const [debounce, setDebounce] = useState("");

  const handleSearch = (e) => {
    const typedata = e.target.value;
    console.log("value:", typedata);
    setSearchQry(typedata);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounce(searchQry);
      console.log("debounce value", searchQry);
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [searchQry]);

  const filteredUser = users.filter((user) =>
    user.toLowerCase().includes(debounce.toLowerCase()),
  );

  return (
    <div>
      <h1>DebounceComp</h1>

      <input
        type="text"
        placeholder="type here.."
        value={searchQry}
        onChange={handleSearch}
      />

      <ul>
        {filteredUser.map((user, index) => (
          <li key={index}>{user}</li>
        ))}
      </ul>
    </div>
  );
};

export default DebounceComp;
