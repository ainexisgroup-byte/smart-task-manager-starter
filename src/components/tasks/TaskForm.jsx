import { useState } from 'react'

const TaskForm = ({ addTask }) => {
  const [title, setTitle] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!title) return

    addTask({
      id: Date.now(),
      title,
      completed: false,
    })

    setTitle('')
  }

  return (
    <form className="mb-5 flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit}>
      <input
        className="min-w-0 flex-1 rounded-xl border border-white/10 bg-slate-900 px-4 py-3.5 text-white outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
        type="text"
        placeholder="Enter task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button
        className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white transition hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-[#070b17]"
        type="submit"
      >
        Add Task
      </button>
    </form>
  )
}

export default TaskForm
