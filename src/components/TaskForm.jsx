import { Form } from "lucide-react";
import { useState } from "react";

const TaskForm = ({ createTask }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [responsible, setResponsible] = useState("");
  const [status, setStatus] = useState("pendiente");
  const [message, setMessage] = useState("");

  const addTask = (e) => {
    e.preventDefault();

    if (name.trim() === "") {
      setMessage("El nombre de la tarea es requerido");
      setTimeout(() => {
        setMessage("");
      }, 5000);
      return;
    }

    createTask({
      name: name,
      description: description,
      responsible: responsible,
      status: status,
      id: crypto.randomUUID(),
    });

    setName("");
    setDescription("");
    setResponsible("");
    setStatus("pendiente");
  };

  return (
    <div className="task-form">
      <div className="flex items-center mb-4 gap-2">
        <Form className="w-5 h-5 text-[#d5e2ec]" />
        <p className="task-form-title">Nueva Tarea</p>
      </div>
      <form onSubmit={addTask}>
        <div className="form-group">
          <label className="block text-sm mb-1 text-slate-400">Nombre:</label>
          <input
            className="form-input"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {message && <p className="form-alert">{message}</p>}
        </div>
        <div className="form-group">
          <label className="block text-sm mb-1 text-slate-400">
            Descripcion:
          </label>
          <textarea
            className="form-textarea h-24"
            name="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="block text-sm mb-1 text-slate-400">
            Reponsable:
          </label>
          <input
            className="form-input"
            name="responsible"
            value={responsible}
            onChange={(e) => setResponsible(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="block text-sm mb-1 text-slate-400">Estado:</label>
          <select
            className="form-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="pendiente">Pendiente</option>
            <option value="en proceso">En proceso</option>
            <option value="finalizada">Finalizada</option>
          </select>
        </div>
        <button type="submit" className="form-button">
          Crear tarea
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
