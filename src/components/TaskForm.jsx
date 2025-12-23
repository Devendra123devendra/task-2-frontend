import { useState } from "react";
import { addTask } from "../api/taskApi";

export default function TaskForm() {
  const [title, setTitle] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    await addTask({ title });
    setTitle("");
    window.location.reload();
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <button>Add</button>
    </form>
  );
}
