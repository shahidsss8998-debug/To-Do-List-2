import React from 'react'
import TodoList from './components/TodoList'
import { Route, Routes } from 'react-router-dom'
import AddTask from './pages/AddTask'
import ViewTask from './pages/ViewTask'
import CompTask from './pages/CompTask'
import { useState } from 'react'

const App = () => {

  const [tasks, setTasks] = useState([])

  const addTask = (task, date) => {
    const newTask = {
      id: Date.now(),
      text: task,
      date: date,
      completed: false
    }

    setTasks([...tasks, newTask])
  }

  const updateTask = (id, updatedText, updatedDate) => {
    const updatedTasks = tasks.map((t) =>
      t.id === id ? { ...t, text: updatedText, date: updatedDate } : t
    )

    setTasks(updatedTasks)
  }

  const deleteTask = (id) => {
    const remainingTasks = tasks.filter((t) => t.id !== id)
    setTasks(remainingTasks)
  }

  const toggleComplete = (id) => {
    const updatedTasks = tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    )
    setTasks(updatedTasks)
  }

  return (
    <div className='h-screen w-full bg-black text-white flex flex-col justify-center items-center'>
      <TodoList />

      <Routes>
        <Route path='/' element={<AddTask addTask={addTask} />} />
        <Route path='/view' element={<ViewTask tasks={tasks} updateTask={updateTask} deleteTask={deleteTask} toggleComplete={toggleComplete} />} />
        <Route path='/completed' element={<CompTask tasks={tasks} />} />
      </Routes>
    </div>
  )
}

export default App