import { useEffect, useState } from "react";
import { getTasks, deleteTask } from "../api/taskApi";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    getTasks().then((res) => setTasks(res.data));
  }, []);

  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          {task.title}
          <button onClick={() => deleteTask(task.id).then(() => window.location.reload())}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
