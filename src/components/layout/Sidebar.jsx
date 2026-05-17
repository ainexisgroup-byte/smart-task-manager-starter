import { FaTasks, FaChartPie, FaCog } from 'react-icons/fa'

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h1 className="logo">aineXis</h1>

      <nav>
        <a href="#">
          <FaChartPie /> Dashboard
        </a>

        <a href="#">
          <FaTasks /> Tasks
        </a>

        <a href="#">
          <FaCog /> Settings
        </a>
      </nav>
    </aside>
  )
}

export default Sidebar
