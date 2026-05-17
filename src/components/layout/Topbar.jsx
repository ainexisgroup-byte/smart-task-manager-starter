const Topbar = ({ search, setSearch }) => {
  return (
    <div className="topbar">
      <h2>Smart Task Manager</h2>

      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  )
}

export default Topbar
