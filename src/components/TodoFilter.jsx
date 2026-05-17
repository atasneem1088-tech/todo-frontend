const FILTERS = ["all", "active", "completed"];

export default function TodoFilter({ filter, setFilter }) {
  return (
    <div className="flex gap-1 mb-6 bg-white/5 rounded-2xl p-1">
      {FILTERS.map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`flex-1 py-2 rounded-xl text-xs font-bold tracking-widest uppercase transition-all ${
            filter === f
              ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-500/20"
              : "text-zinc-500 hover:text-zinc-300"
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
