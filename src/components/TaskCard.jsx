const TaskCard = ({ task, changeStatus }) => {
  const statusClass = {
    pendiente: "task-status-pending",
    "en proceso": "task-status-in-progress",
    finalizada: "task-status-completed",
  };

  return (
    <div className="task-card">
      <div className="task-card-header">
        <p className="task-card-title">{task.name}</p>
        <select
          className={`task-status ${statusClass[task.status]}`}
          value={task.status}
          onChange={(e) => changeStatus(task.id, e.target.value)}
        >
          <option value="pendiente">Pendiente</option>
          <option value="en proceso">En proceso</option>
          <option value="finalizada">Finalizada</option>
        </select>
      </div>
      <div className="mb-4">
        <p className="task-description">{task.description}</p>
      </div>
      <div className="task-footer">
        <div className="task-avatar">
          <p className="task-avatar-text">{task.responsible[0]}</p>
        </div>
        <p className="text-sm text-slate-400">{task.responsible}</p>
      </div>
    </div>
  );
};

export default TaskCard;
