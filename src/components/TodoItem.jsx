import { useState } from "react";

const PRIORITY_STYLES = {
  high: "bg-rose-500/10 border-rose-500/30 text-rose-400",
  medium: "bg-amber-500/10 border-amber-500/30 text-amber-400",
  low: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400",
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const saveEdit = () => {
    if (draft.trim()) onEdit(todo.id, draft.trim());
    else setDraft(todo.text);
    setEditing(false);
  };

  const handleKey = (e) => {
    if (e.key === "Enter") saveEdit();
    if (e.key === "Escape") {
      setDraft(todo.text);
      setEditing(false);
    }
  };

  return (
    <li className="group flex items-center gap-3 bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] rounded-2xl px-4 py-3 transition-all">
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
          todo.completed
            ? "bg-gradient-to-br from-violet-500 to-fuchsia-500 border-transparent"
            : "border-zinc-600 hover:border-violet-500"
        }`}
      >
        {todo.completed && (
          <svg className="w-3 h-3" fill="none" stroke="white" strokeWidth={3} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Text / Edit input */}
      <div className="flex-1 min-w-0">
        {editing ? (
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={handleKey}
            className="w-full bg-transparent text-sm text-white outline-none border-b border-violet-500 pb-0.5"
          />
        ) : (
          <span
            className={`text-sm block truncate cursor-pointer ${
              todo.completed ? "line-through text-zinc-600" : "text-zinc-200"
            }`}
            onDoubleClick={() => !todo.completed && setEditing(true)}
          >
            {todo.text}
          </span>
        )}
      </div>

      {/* Priority badge */}
      <span
        className={`shrink-0 text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-lg border ${
          PRIORITY_STYLES[todo.priority]
        }`}
      >
        {todo.priority}
      </span>

      {/* Actions */}
      <div className="shrink-0 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {!todo.completed && (
          <button
            onClick={() => setEditing(true)}
            className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
        )}
        <button
          onClick={() => onDelete(todo.id)}
          className="w-7 h-7 rounded-lg bg-white/5 hover:bg-rose-500/20 flex items-center justify-center text-zinc-400 hover:text-rose-400 transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </li>
  );
}
