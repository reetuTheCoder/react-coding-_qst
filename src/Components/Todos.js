import React, { useState } from "react";

const Todos = () => {
  const [inputval, setInputval] = useState("");
  const [todos, setTodos] = useState([]);

  const addInput = () => {
    if (inputval.trim() === "") return;

    const newTaks = {
      id: Date.now(),
      completed: false,
      text: inputval,
    };

    setTodos([...todos, newTaks]);
    setInputval("");
  };

  const completedTask = (id) => {
    let updateTodo = todos.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    );

    setTodos(updateTodo);
  };
  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="type here..."
          value={inputval}
          onChange={(e) => setInputval(e.target.value)}
        />
        <button onClick={addInput}>Add</button>
      </div>

      <div>
        <ul>
          {todos.map((item) => (
            <li
              key={item.id}
              style={{
                textDecoration: item.completed ? "line-through" : "none",
              }}
              onClick={() => completedTask(item.id)}
            >
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Todos;
