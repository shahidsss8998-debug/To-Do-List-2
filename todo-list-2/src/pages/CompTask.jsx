import React from 'react'

const CompTask = ({ tasks }) => {

  const completedTasks = tasks.filter(t => t.completed)

  return (
    <div className='w-[90%] outline-none'>
        <div className='flex justify-between items-center mb-10'>
        <h2 className='text-3xl font-bold text-white tracking-tight'>Completed Tasks</h2>
        <span className='px-4 py-1.5 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-bold border border-emerald-500/20 uppercase tracking-widest'>
          {completedTasks.length} {completedTasks.length === 1 ? 'Task' : 'Tasks'}
        </span>
      </div>

      {completedTasks.length === 0 ? (
        <div className='text-center py-24 bg-white/[0.02] backdrop-blur-sm rounded-[2.5rem] border border-dashed border-white/10'>
          <div className='bg-emerald-500/10 w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-emerald-500/20'>
            <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <p className='text-gray-400 font-medium'>No completed tasks yet. Keep going!</p>
        </div>
      ) : (
        <div className='grid gap-6 animate-in fade-in slide-in-from-bottom-5 duration-700'>
          {completedTasks.map((t) => (
            <div 
              key={t.id} 
              className='p-6 bg-white/[0.03] backdrop-blur-xl border border-emerald-500/20 rounded-[2rem] transition-all duration-500 hover:bg-white/[0.06] hover:scale-[1.01]'
            >
              <div className='flex justify-between items-center gap-6'>
                <div className='space-y-3'>
                  <h3 className='text-xl font-bold tracking-tight text-emerald-400/90 line-through decoration-emerald-500/40 decoration-2'>
                    {t.text}
                  </h3>
                  <div className='flex items-center gap-3 text-sm font-medium'>
                    <span className='flex items-center gap-1.5 text-gray-500 bg-white/5 px-3 py-1 rounded-full border border-white/5'>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                      {new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className='px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-bold border border-emerald-500/10 uppercase tracking-tighter'>
                      Verified Done
                    </span>
                  </div>
                </div>
                <div className='bg-emerald-500/20 w-12 h-12 flex-shrink-0 rounded-2xl flex items-center justify-center border border-emerald-500/20 shadow-lg shadow-emerald-500/10'>
                  <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CompTask