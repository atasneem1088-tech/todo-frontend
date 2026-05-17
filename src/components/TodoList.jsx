export default function TodoStats({ todos }) {
  const total = todos.length;
  const done = todos.filter((t) => t.completed).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div className="mb-8">
      <div className="flex justify-between items-end mb-2">
        <span className="text-xs text-zinc-500 tracking-widest uppercase">
          Progress
        </span>
        <span className="text-xs font-bold text-violet-400">
          {done}/{total} done
        </span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
