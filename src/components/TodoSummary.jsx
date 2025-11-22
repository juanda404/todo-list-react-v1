function TodoSummary({ TareasSelecionadas }) {
    return (
        <div style={{ marginTop: "10px" }}>
            <h2>Resumen de Tareas Seleccionadas: {TareasSelecionadas.length}</h2>
            {TareasSelecionadas.length === 0 && <p>No hay tareas seleccionadas.</p>}
        </div>
    );
}

export default TodoSummary; 
