import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { useState } from "react";
import TaskModal from "./TaskModal";

const colors = {
  Low: "bg-green-100",
  Medium: "bg-yellow-100",
  High: "bg-red-100"
};

export default function TaskCard({ task }) {
  const [open, setOpen] = useState(false);

  const { attributes, listeners, setNodeRef, transform } =
    useDraggable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform)
  };

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        {...listeners}
        {...attributes}
        onClick={() => setOpen(true)}
        className={`${colors[task.priority]} p-2 my-2 rounded shadow cursor-pointer`}
      >
        <h3 className="font-bold">{task.title}</h3>
        <p className="text-sm">{task.tag} • {task.priority}</p>
        {task.deadline && (
          <p className="text-xs">📅 {task.deadline}</p>
        )}
      </div>

      {open && <TaskModal task={task} close={() => setOpen(false)} />}
    </>
  );
}
