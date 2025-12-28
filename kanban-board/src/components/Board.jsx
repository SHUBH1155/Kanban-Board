import { DndContext, closestCenter } from "@dnd-kit/core";
import Column from "./Column";
import { useTasks } from "../context/TaskContext";

const columns = ["To Do", "In Progress", "Done"];

export default function Board() {
  const { tasks, updateTask } = useTasks();

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const task = tasks.find(t => t.id === active.id);
    if (task && task.status !== over.id) {
      updateTask({ ...task, status: over.id });
    }
  };

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="grid gap-4 md:grid-cols-3">
        {columns.map(col => (
          <Column key={col} status={col} />
        ))}
      </div>
    </DndContext>
  );
}
