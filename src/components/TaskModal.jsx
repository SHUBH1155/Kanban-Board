import { useTasks } from "../context/TaskContext";

export default function TaskModal({ task, close }) {
  const { updateTask } = useTasks();

  if (!task) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-96">
        <input
          className="w-full border p-2 mb-2"
          value={task.title}
          onChange={(e) => updateTask({ ...task, title: e.target.value })}
        />
        <textarea
          className="w-full border p-2 mb-2"
          value={task.description}
          onChange={(e) =>
            updateTask({ ...task, description: e.target.value })
          }
        />
        <select
          className="w-full border p-2 mb-2"
          value={task.status}
          onChange={(e) =>
            updateTask({ ...task, status: e.target.value })
          }
        >
          <option value="todo">To Do</option>
          <option value="progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button className="bg-red-500 text-white px-4 py-2 w-full" onClick={close}>
          Close
        </button>
      </div>
    </div>
  );
}
