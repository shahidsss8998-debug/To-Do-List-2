import React, { useState } from 'react'

const AddTask = ({ addTask }) => {

  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  const notFilled = () => {
    if (!task || !date) {
      setMessage("Please fill all fields");
      return
    }

    addTask(task, date);

    setMessage("Task Added Successfully");

    setTask('');
    setDate('');
    
    setTimeout(() => setMessage(''), 3000);

  }

  return (
    <div className='w-full max-w-lg mx-auto bg-white/5 backdrop-blur-2xl rounded-[2rem] p-8 border border-white/10 shadow-2xl'>
      <h2 className='text-2xl font-bold mb-8 text-center text-white/90 tracking-tight'>Create New Task</h2>
      
      <div className='space-y-6'>
        <div className='space-y-2'>
          <label className='text-sm font-medium text-indigo-300/80 ml-1'>Task Description</label>
          <input
            className='w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:bg-white/10 transition-all duration-300'
            type="text"
            placeholder='What needs to be done?'
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
        </div>

        <div className='space-y-2'>
          <label className='text-sm font-medium text-indigo-300/80 ml-1'>Due Date</label>
          <input
            className='w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:bg-white/10 transition-all duration-300 [color-scheme:dark]'
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <button 
          onClick={notFilled} 
          className='w-full py-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold rounded-2xl shadow-xl shadow-indigo-600/20 active:scale-[0.98] transition-all duration-300 mt-4'
        >
          Add Task
        </button>

        {message && (
          <p className={`text-center p-4 rounded-2xl text-sm font-semibold animate-in fade-in zoom-in duration-300 border ${
            message.includes('Successfully') 
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
              : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
          }`}>
            {message}
          </p>
        )}
      </div>
    </div>
  )
}

export default AddTask