import { useDroppable } from "@dnd-kit/core";
import { useTasks } from "../context/TaskContext";
import TaskCard from "./TaskCard";
import TaskForm from "./TaskForm";

export default function Column({ status }) {
  const { tasks } = useTasks();
  const { setNodeRef } = useDroppable({ id: status });

  return (
    <div
      ref={setNodeRef}
      className="bg-white rounded-lg shadow p-3 min-h-[450px]"
    >
      <h2 className="font-semibold text-lg mb-2">{status}</h2>

      <TaskForm status={status} />

      {tasks
        .filter(task => task.status === status)
        .map(task => (
          <TaskCard key={task.id} task={task} />
        ))}
    </div>
  );
}
