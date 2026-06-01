import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasklist, setTaskslist] = useState([]);
  const handleAddTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      title: task,
    };
    setTaskslist([...tasklist, newTask]);
    setTask("");
  };
  const [search, setSearch] = useState("");
  const filteredTask = tasklist.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()),
  );
  const handleDelete = (id) => {
    const updatedTasks = tasklist.filter((item) => item.id !== id);

    setTaskslist(updatedTasks);
  };

  return (
    <div>
      <h1>My Todo List</h1>
      <input
        type="text"
        placeholder="Enter Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={handleAddTask}>Add Task</button>
      {tasklist.map((item) => (
        <p key={item.id}>{item.title}</p>
      ))}
      {tasklist.length === 0 && <p>No Tasks Avaliable</p>}
      <input
        type="text"
        placeholder="Search Task"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {filteredTask.map((item) => (
        <div key={item.id}>
          <p>{item.title}</p>
          <button onClick={() => handleDelete(item.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
export default App;
