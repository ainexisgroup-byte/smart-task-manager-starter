import { useEffect, useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import StatsCard from "../components/cards/StatsCard";
import TaskForm from "../components/tasks/TaskForm";
import TaskList from "../components/tasks/TaskList";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    try {
      const savedTasks = JSON.parse(localStorage.getItem("tasks"));

      if (Array.isArray(savedTasks)) {
        setTasks(savedTasks);
      }
    } catch {
      localStorage.removeItem("tasks");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => setTasks((currentTasks) => [...currentTasks, task]);

  const deleteTask = (id) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id),
    );
  };

  const toggleComplete = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="dashboard">
      <Sidebar />

      <main className="main-content">
        <Topbar search={search} setSearch={setSearch} />

        <div className="stats-grid">
          <StatsCard title="Total Tasks" value={tasks.length} />
          <StatsCard
            title="Completed"
            value={tasks.filter((t) => t.completed).length}
          />
          <StatsCard
            title="Pending"
            value={tasks.filter((t) => !t.completed).length}
          />
        </div>

        <TaskForm addTask={addTask} />

        <TaskList
          tasks={filteredTasks}
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
        />
      </main>
    </div>
  );
};

export default Dashboard;
