import "./TodoList.css";

function TodoList({ tareas, TareasSelecionadas, setTareasSeleccionadas }) {
  const toggleTarea = (tarea) => {
    if (TareasSelecionadas.includes(tarea.id)) {
      setTareasSeleccionadas(
        TareasSelecionadas.filter((id) => id !== tarea.id)
      );
    } else {
      setTareasSeleccionadas([...TareasSelecionadas, tarea.id]);
    }
  };

  function Delete(id) {
    setTareasSeleccionadas((prev) => prev.filter((taskId) => taskId !== id));
  }

  return (
    <div className="todo-container">
      {tareas.map((tarea) => (
        <div key={tarea.id} className="todo-item"> 
        <label className="todo-info">

          <input
            type="checkbox"
            checked={TareasSelecionadas.includes(tarea.id)}
            onChange={() => toggleTarea(tarea)}
            />
          <span className="todo-name">{tarea.nombre}</span>
        </label>
          <button className="delete-btn" onClick={()  => Delete(tarea.id)}>Eliminar </button>
        </div>
      ))}
    </div>
  );
}

export default TodoList;
