import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useTasks } from "../context/TaskContext";

export default function TaskCard({ task, openModal }) {
  const { deleteTask } = useTasks();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => openModal(task)}
      className="bg-white p-3 rounded shadow cursor-grab active:cursor-grabbing"
    >
      <h3 className="font-bold">{task.title}</h3>
      <p className="text-sm">{task.description}</p>

      <button
        onClick={(e) => {
          e.stopPropagation();
          deleteTask(task.id);
        }}
        className="text-red-500 text-xs mt-2"
      >
        Delete
      </button>
    </div>
  );
}
