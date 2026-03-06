import React, {  useState } from "react";
import useDebounce from "./useDebounce";

let users = [
  "reetu",
  "geeta",
  "sunita",
  "shivanya",
  "shivi",
  "shivi",
  "roshni",
];

const UsersComp = () => {
  const [searchQry, setSearchQry] = useState("");

  let debounceVal = useDebounce(searchQry, 500);

  const handleSearch = (e) => {
    const typedata = e.target.value;
    // console.log("value:", typedata);
    setSearchQry(typedata);
  };

  const filteredUser = users.filter((user) =>
    user.toLowerCase().includes(debounceVal.toLowerCase()),
  );

  return (
    <div>
      <h1>UsersComp</h1>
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

export default UsersComp;
