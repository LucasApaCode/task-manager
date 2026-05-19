import { useState } from "react";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";

function App() {
  const [tasks, setTasks] = useState([]);

  const createTask = (taskObject) => {
    setTasks(tasks.concat(taskObject));
  };

  const changeStatus = (id, newStatus) => {
    const task = tasks.find((t) => t.id === id);
    const changedTask = { ...task, status: newStatus };

    setTasks(tasks.map((task) => (task.id !== id ? task : changedTask)));
  };

  return (
    <div className="app-container min-h-screen flex flex-col">
      <header className="bg-[#0b0f15] border-b border-[#25272f] px-8 py-4 flex justify-center items-center mb-5">
        <h1 className="text-3xl font-bold text-[#adc6ff]">TaskFlow</h1>
      </header>
      <div className="flex-1 flex items-stretch gap-6 p-6 min-h-0">
        <div className="w-1/3 h-full">
          <TaskForm createTask={createTask} />
        </div>
        <div className="w-2/3 h-full min-h-0">
          <TaskList tasks={tasks} changeStatus={changeStatus} />
        </div>
      </div>
    </div>
  );
}

export default App;
