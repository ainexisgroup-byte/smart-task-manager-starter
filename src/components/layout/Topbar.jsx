const Topbar = ({ search, setSearch }) => {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <h2 className="text-2xl font-semibold text-white">Smart Task Manager</h2>

      <input
        className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-3 text-white outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 sm:w-[300px]"
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  )
}

export default Topbar
