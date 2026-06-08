import { useReducer, useState } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];

    case "DELETE":
      return state.filter((item, index) => index !== action.payload);

    default:
      return state;
  }
};

export default function Tasks() {
  const [task, setTask] = useState("");

  const [tasks, dispatch] = useReducer(reducer, []);

  const addTask = () => {
    if (task === "") return;

    dispatch({
      type: "ADD",
      payload: task,
    });

    setTask("");
  };

  return (
    <div className="page">
      <h1>Task Manager</h1>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      {tasks.map((item, index) => (
        <div className="task" key={index}>
          <p>{item}</p>

          <button
            onClick={() =>
              dispatch({
                type: "DELETE",
                payload: index,
              })
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}