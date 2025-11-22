import { useState } from 'react'
import TodoList from './components/TodoList'
import TodoSummary from './components/TodoSummary'  
import './App.css'


function App() {
  const [TareasSelecionadas, setTareasSeleccionadas] = useState([])

  const tareas = [
    { id: 1, nombre: 'Hacer Ejercicio' },
    { id: 2, nombre: 'Estudiar React' },
    { id: 3, nombre: 'Aprender Python' },
  ]

  return (
    <>
      <h1>Mis Tareas</h1>
      <TodoList
        tareas={tareas}
        TareasSelecionadas={TareasSelecionadas}
        setTareasSeleccionadas={setTareasSeleccionadas}
      />
      <TodoSummary TareasSelecionadas={TareasSelecionadas} /> 
    </>
  )
}

export default App
