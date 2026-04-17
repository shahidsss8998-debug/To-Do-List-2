import React, { useState } from 'react'

const ViewTask = ({ tasks, updateTask, deleteTask, toggleComplete }) => {
  const [editId, setEditId] = useState(null)
  const [newText, setNewText] = useState('')
  const [newDate, setNewDate] = useState('')

  const handleEdit = (task) => {
    setEditId(task.id)
    setNewText(task.text)
    setNewDate(task.date)
  }

  const handleSave = (id) => {
    updateTask(id, newText, newDate)
    setEditId(null)
  }

  return (
    <div className='w-[90%]'>
      <div className='flex justify-between items-center mb-10'>
        <h2 className='text-3xl font-bold text-white tracking-tight'>All Tasks</h2>
        <span className='px-4 py-1.5 bg-indigo-500/10 text-indigo-400 rounded-full text-xs font-bold border border-indigo-500/20 uppercase tracking-widest'>
          {tasks.length} {tasks.length === 1 ? 'Task' : 'Tasks'}
        </span>
      </div>

      {tasks.length === 0 ? (
        <div className='text-center py-24 bg-white/[0.02] backdrop-blur-sm rounded-[2.5rem] border border-dashed border-white/10'>
          <div className='bg-indigo-500/10 w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-indigo-500/20'>
            <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
          </div>
          <p className='text-gray-400 font-medium'>Your task list is empty. Add something!</p>
        </div>
      ) : (
        <div className='grid gap-6'>
          {tasks.map((t) => (
            <div 
              key={t.id} 
              className={`group relative p-6 bg-white/[0.03] backdrop-blur-xl border rounded-[2rem] transition-all duration-500 ${
                t.completed ? 'border-emerald-500/20 opacity-70' : 'border-white/10 hover:border-white/20 hover:bg-white/[0.06] hover:-translate-y-1'
              }`}
            >
              {editId === t.id ? (
                <div className='space-y-4'>
                  <input
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                    className='w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/10 transition-all'
                  />
                  <div className='flex flex-col sm:flex-row gap-3'>
                    <input
                      type="date"
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      className='flex-1 p-4 bg-white/5 border border-white/10 rounded-2xl text-white [color-scheme:dark] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/10 transition-all'
                    />
                    <div className='flex gap-2'>
                      <button
                        onClick={() => handleSave(t.id)}
                        className='flex-1 sm:flex-none px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl shadow-lg shadow-emerald-600/20 active:scale-95 transition-all'
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditId(null)}
                        className='flex-1 sm:flex-none px-6 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl active:scale-95 transition-all'
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-6'>
                  <div className='flex-1 space-y-2'>
                    <h3 className={`text-xl font-bold tracking-tight transition-all duration-500 ${t.completed ? 'line-through text-gray-500' : 'text-white'}`}>
                      {t.text}
                    </h3>
                    <div className='flex items-center gap-3 text-sm font-medium'>
                      <span className='flex items-center gap-1.5 text-gray-500 bg-white/5 px-3 py-1 rounded-full border border-white/5'>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                        {new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      {t.completed && (
                        <span className='px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-bold border border-emerald-500/10'>
                          Done
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className='flex items-center gap-3 w-full md:w-auto'>
                    <button
                      onClick={() => toggleComplete(t.id)}
                      className={`flex-1 md:flex-none px-6 py-3.5 rounded-2xl text-sm font-bold shadow-lg transition-all active:scale-95 ${
                        t.completed 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20' 
                          : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/20'
                      }`}
                    >
                      {t.completed ? 'Undo' : 'Complete'}
                    </button>
                    <div className='flex gap-2'>
                        <button
                        onClick={() => handleEdit(t)}
                        className='p-3.5 bg-white/5 hover:bg-white/10 text-amber-400 rounded-2xl border border-white/5 transition-all active:scale-95'
                        title='Edit Task'
                        >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                        </button>
                        <button
                        onClick={() => deleteTask(t.id)}
                        className='p-3.5 bg-white/5 hover:bg-rose-500/10 text-rose-500 rounded-2xl border border-white/5 transition-all active:scale-95'
                        title='Delete Task'
                        >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ViewTask