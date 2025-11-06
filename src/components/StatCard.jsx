export default function StatCard({ value, label, icon }) {
  return (
    <div className="backdrop-blur-2xl bg-white/15 border border-white/25 rounded-2xl p-6 shadow-2xl hover:bg-white/20 hover:scale-105 transition-all duration-300 text-center">
      {icon && <div className="text-4xl mb-3">{icon}</div>}
      <div className="text-4xl font-bold text-white mb-2 drop-shadow-2xl">{value}</div>
      <div className="text-white/80 text-sm font-medium drop-shadow-md">{label}</div>
    </div>
  )
}

