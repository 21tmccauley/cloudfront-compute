export default function Card({ title, description }) {
  return (
    <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 transition-all duration-300">
      <h3 className="text-xl font-light text-white mb-4 tracking-tight">
        {title}
      </h3>
      <p className="text-white/70 font-light leading-relaxed">
        {description}
      </p>
    </div>
  )
}

