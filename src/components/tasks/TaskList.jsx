import TaskItem from './TaskItem'

const TaskList = ({ tasks, deleteTask, toggleComplete }) => {
  return (
    <div className="flex flex-col gap-4">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
        />
      ))}
    </div>
  )
}

export default TaskList
