import { ClipboardList } from "lucide-react";
import TaskCard from "./TaskCard";

const TaskList = ({ tasks, changeStatus }) => {
  if (tasks.length === 0) {
    return (
      <div className="font-semibold min-h-[70vh] text-center flex justify-center items-center text-slate-50">
        No hay tareas disponibles...
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col min-h-0">
      <div className="flex items-center mb-6 gap-2">
        <ClipboardList className="w-8 h-8 text-[#d5e2ec]" />
        <p className="font-bold text-3xl text-[#d5e2ec]">Tareas</p>
      </div>
      <div className="task-list-container">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} changeStatus={changeStatus} />
        ))}
      </div>
    </div>
  );
};

export default TaskList;
