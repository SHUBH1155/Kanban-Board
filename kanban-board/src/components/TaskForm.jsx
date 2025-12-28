import { useState } from "react";
import { useTasks } from "../context/TaskContext";
import { v4 as uuid } from "uuid";

export default function TaskForm({ status }) {
  const { addTask } = useTasks();

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Low");
  const [tag, setTag] = useState("");
  const [deadline, setDeadline] = useState("");

  const submit = () => {
    if (!title) return;

    addTask({
      id: uuid(),
      title,
      description: "",
      status,
      priority,
      tag,
      deadline
    });

    setTitle("");
    setTag("");
    setDeadline("");
  };

  return (
    <div className="space-y-2 mb-3">
      <input
        className="border w-full p-1 rounded"
        placeholder="Task title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <div className="flex gap-1">
        <select
          className="border p-1 rounded flex-1"
          onChange={e => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <input
          className="border p-1 rounded flex-1"
          placeholder="Tag"
          value={tag}
          onChange={e => setTag(e.target.value)}
        />
      </div>

      <input
        type="date"
        className="border p-1 rounded w-full"
        value={deadline}
        onChange={e => setDeadline(e.target.value)}
      />

      <button
        onClick={submit}
        className="bg-blue-600 text-white w-full py-1 rounded"
      >
        Add Task
      </button>
    </div>
  );
}
