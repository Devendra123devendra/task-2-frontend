
import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:5000/comments/1";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  // READ
  const fetchTasks = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setTasks(data);
  };

  // CREATE
  const addTask = async () => {
    if (!title) return alert("Task empty hai");

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title })
    });

    setTitle("");
    fetchTasks();
  };

  // UPDATE
  const editTask = async (id, oldTitle) => {
    const newTitle = prompt("Edit Task", oldTitle);
    if (!newTitle) return;

    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle })
    });

    fetchTasks();
  };

  // DELETE
  const deleteTask = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="container">
      <h1>Task Manager</h1>

      <div className="task-form">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task"
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title}
            <div>
              <button onClick={() => editTask(task.id, task.title)}>
                Edit
              </button>
              <button onClick={() => deleteTask(task.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
