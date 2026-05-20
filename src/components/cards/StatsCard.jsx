const StatsCard = ({ title, value }) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-lg shadow-black/20">
      <h3 className="text-sm font-medium text-slate-400">{title}</h3>
      <h1 className="mt-3 text-4xl font-bold text-white">{value}</h1>
    </div>
  )
}

export default StatsCard
