import { FaTasks, FaChartPie, FaCog } from 'react-icons/fa'

const Sidebar = () => {
  return (
    <aside className="w-full border-b border-white/10 bg-slate-950/95 px-6 py-6 lg:min-h-screen lg:w-[250px] lg:border-b-0 lg:border-r lg:p-[30px]">
      <h1 className="mb-8 text-3xl font-bold text-blue-500 lg:mb-10">
        aineXis
      </h1>

      <nav className="flex flex-col gap-4">
        <a
          href="#"
          className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-100 transition hover:bg-white/10 hover:text-blue-200"
        >
          <FaChartPie /> Dashboard
        </a>

        <a
          href="#"
          className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-100 transition hover:bg-white/10 hover:text-blue-200"
        >
          <FaTasks /> Tasks
        </a>

        <a
          href="#"
          className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-100 transition hover:bg-white/10 hover:text-blue-200"
        >
          <FaCog /> Settings
        </a>
      </nav>
    </aside>
  )
}

export default Sidebar
