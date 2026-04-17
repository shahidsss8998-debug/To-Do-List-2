import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const TodoList = () => {
  const location = useLocation();

  const getLinkClass = (path) => {
    const isActive = location.pathname === path;
    return `px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
      isActive 
        ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.5)]' 
        : 'text-gray-400 hover:text-white hover:bg-white/10'
    }`;
  }

  return (
    <div className='w-full'>
      <h1 className='text-center text-44 font-bold mb-8 bg-gradient-to-r from-indigo-400 to-fuchsia-400 bg-clip-text text-transparent tracking-tight'>
        TaskFlow
      </h1>
      <nav className='flex justify-center items-center gap-2 p-1.5 bg-white/5 backdrop-blur-xl rounded-full border border-white/10 max-w-fit mx-auto'>
        <Link to='/' className={getLinkClass('/')}>
          Add Task
        </Link>
        <Link to='/view' className={getLinkClass('/view')}>
          View Tasks
        </Link>
        <Link to='/completed' className={getLinkClass('/completed')}>
          Completed
        </Link>
      </nav>
    </div>
  )
}

export default TodoList