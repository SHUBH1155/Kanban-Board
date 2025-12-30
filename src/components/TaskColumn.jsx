import { useDroppable } from "@dnd-kit/core";
import TaskCard from "./TaskCard";

export default function TaskColumn({ id, title, tasks, openModal }) {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className="bg-gray-100 p-4 rounded-xl min-h-[400px]"
    >
      <h2 className="font-bold mb-3 text-center">{title}</h2>

      <div className="space-y-3">
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} openModal={openModal} />
        ))}
      </div>
    </div>
  );
}
