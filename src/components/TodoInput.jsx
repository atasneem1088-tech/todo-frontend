import { useState } from "react";

const PRIORITIES = [
  { value: "high", label: "High", color: "text-rose-400" },
  { value: "medium", label: "Med", color: "text-amber-400" },
  { value: "low", label: "Low", color: "text-emerald-400" },
];

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("medium");

  const handleSubmit = () => {
    if (!text.trim()) return;
    onAdd(text.trim(), priority);
    setText("");
  };

  const handleKey = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 focus-within:border-violet-500/60 transition-colors">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Add a new task..."
          className="flex-1 bg-transparent text-sm text-white placeholder-zinc-600 outline-none"
        />

        {/* Priority selector */}
        <div className="flex gap-1">
          {PRIORITIES.map((p) => (
            <button
              key={p.value}
              onClick={() => setPriority(p.value)}
              className={`text-[10px] font-bold tracking-widest px-2 py-1 rounded-lg transition-all ${
                priority === p.value
                  ? "bg-white/10 " + p.color
                  : "text-zinc-600 hover:text-zinc-400"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Add button */}
        <button
          onClick={handleSubmit}
          className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center hover:scale-105 transition-transform shadow-lg shadow-violet-500/30"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
    </div>
  );
}
