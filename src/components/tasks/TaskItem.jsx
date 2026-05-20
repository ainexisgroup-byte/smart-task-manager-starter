import { FaTrash } from 'react-icons/fa'

const TaskItem = ({ task, deleteTask, toggleComplete }) => {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-slate-900 p-5">
      <div className="flex min-w-0 items-center gap-3">
        <input
          className="h-4 w-4 shrink-0 accent-blue-500"
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleComplete(task.id)}
        />

        <span
          className={`min-w-0 break-words text-sm sm:text-base ${
            task.completed ? 'text-slate-500 line-through' : 'text-slate-100'
          }`}
        >
          {task.title}
        </span>
      </div>

      <button
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-red-400 transition hover:bg-red-500/10 hover:text-red-300 focus:outline-none focus:ring-2 focus:ring-red-400/40"
        type="button"
        aria-label={`Delete ${task.title}`}
        onClick={() => deleteTask(task.id)}
      >
        <FaTrash />
      </button>
    </div>
  )
}

export default TaskItem
