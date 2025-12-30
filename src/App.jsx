import { useState } from "react";
import { DndContext, closestCenter } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useTasks } from "./context/TaskContext";

import TaskForm from "./components/TaskForm";
import TaskColumn from "./components/TaskColumn";
import TaskModal from "./components/TaskModal";

export default function App() {
  const { tasks, updateTask } = useTasks();
  const [selected, setSelected] = useState(null);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const draggedTask = tasks.find(t => t.id === active.id);
    if (!draggedTask) return;

    if (draggedTask.status !== over.id) {
      updateTask({ ...draggedTask, status: over.id });
    }
  };

  const todo = tasks.filter(t => t.status === "todo");
  const progress = tasks.filter(t => t.status === "progress");
  const done = tasks.filter(t => t.status === "done");

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-yellow-300 to-blue-400 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Kanban Task Manager
      </h1>

      <TaskForm />

      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <SortableContext items={todo.map(t => t.id)} strategy={verticalListSortingStrategy}>
            <TaskColumn
              id="todo"
              title="To Do"
              tasks={todo}
              openModal={setSelected}
            />
          </SortableContext>

          <SortableContext items={progress.map(t => t.id)} strategy={verticalListSortingStrategy}>
            <TaskColumn
              id="progress"
              title="In Progress"
              tasks={progress}
              openModal={setSelected}
            />
          </SortableContext>

          <SortableContext items={done.map(t => t.id)} strategy={verticalListSortingStrategy}>
            <TaskColumn
              id="done"
              title="Done"
              tasks={done}
              openModal={setSelected}
            />
          </SortableContext>

        </div>
      </DndContext>

      <TaskModal task={selected} close={() => setSelected(null)} />
    </div>
  );
}
