import React, { useState } from "react";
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
  const [filteredUsers, setFilteredUsers] = useState(users);

  const searchUsers = (value) => {
    const result = users.filter((user) =>
      user.toLowerCase().includes(value.toLowerCase()),
    );
    setFilteredUsers(result);
  };
  let debounceVal = useDebounce(searchUsers, 500);

  const handleSearch = (e) => {
    const typedata = e.target.value;
    // console.log("value:", typedata);
    setSearchQry(typedata);
    debounceVal(typedata);
  };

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
        {filteredUsers.map((user, index) => (
          <li key={index}>{user}</li>
        ))}
      </ul>
    </div>
  );
};

export default UsersComp;
