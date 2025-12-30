import { useState } from "react";
import { useTasks } from "../context/TaskContext";
import { v4 as uuid } from "uuid";

export default function TaskForm() {
  const { addTask } = useTasks();
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "todo",
  });

  const submit = (e) => {
    e.preventDefault();
    addTask({ ...form, id: uuid() });
    setForm({ title: "", description: "", status: "todo" });
  };

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded-xl shadow mb-6">
      <input
        className="w-full p-2 border rounded mb-2"
        placeholder="Task Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />
      <textarea
        className="w-full p-2 border rounded mb-2"
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <select
        className="w-full p-2 border rounded mb-2"
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value })}
      >
        <option value="todo">To Do</option>
        <option value="progress">In Progress</option>
        <option value="done">Done</option>
      </select>
      <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">
        Add Task
      </button>
    </form>
  );
}
