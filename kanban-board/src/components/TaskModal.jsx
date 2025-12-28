import { useState } from "react";
import { useTasks } from "../context/TaskContext";

export default function TaskModal({ task, close }) {
  const { updateTask, deleteTask } = useTasks();

  const [description, setDescription] = useState(task.description);
  const [priority, setPriority] = useState(task.priority);
  const [tag, setTag] = useState(task.tag);
  const [deadline, setDeadline] = useState(task.deadline);

  const save = () => {
    updateTask({
      ...task,
      description,
      priority,
      tag,
      deadline
    });
    close();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white p-4 rounded w-80">
        <h2 className="font-bold mb-2">{task.title}</h2>

        <textarea
          className="border w-full p-1 mb-2"
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <select
          className="border w-full p-1 mb-2"
          value={priority}
          onChange={e => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <input
          className="border w-full p-1 mb-2"
          placeholder="Tag"
          value={tag}
          onChange={e => setTag(e.target.value)}
        />

        <input
          type="date"
          className="border w-full p-1 mb-3"
          value={deadline}
          onChange={e => setDeadline(e.target.value)}
        />

        <div className="flex justify-between">
          <button
            onClick={save}
            className="bg-green-600 text-white px-3 py-1 rounded"
          >
            Save
          </button>

          <button
            onClick={() => {
              deleteTask(task.id);
              close();
            }}
            className="bg-red-600 text-white px-3 py-1 rounded"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
