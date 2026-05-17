import { FaTrash } from 'react-icons/fa'

const TaskItem = ({ task, deleteTask, toggleComplete }) => {
  return (
    <div className="task-item">
      <div>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleComplete(task.id)}
        />

        <span className={task.completed ? 'completed' : ''}>
          {task.title}
        </span>
      </div>

      <button onClick={() => deleteTask(task.id)}>
        <FaTrash />
      </button>
    </div>
  )
}

export default TaskItem
