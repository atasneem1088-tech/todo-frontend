import { useState, useEffect } from "react";
import Login from "./components/Login";
import TodoInput from "./components/TodoInput";
import TodoFilter from "./components/TodoFilter";
import TodoList from "./components/TodoList";
import TodoStats from "./components/TodoStats";
import { getTodos, createTodo, updateTodo, deleteTodo, getToken, removeToken } from "./api";

export default function App() {
  const [user, setUser] = useState(null);
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (getToken()) {
      setUser({ loggedIn: true });
      fetchTodos();
    }
  }, []);

  const fetchTodos = async () => {
    const data = await getTodos();
    if (Array.isArray(data)) setTodos(data);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    fetchTodos();
  };

  const handleLogout = () => {
    removeToken();
    setUser(null);
    setTodos([]);
  };

  const addTodo = async (text, priority) => {
    const newTodo = await createTodo(text, priority);
    if (newTodo._id) setTodos([newTodo, ...todos]);
  };

  const toggleTodo = async (id) => {
    const todo = todos.find((t) => t._id === id);
    const updated = await updateTodo(id, { completed: !todo.completed });
    setTodos(todos.map((t) => (t._id === id ? updated : t)));
  };

  const deleteTodoById = async (id) => {
    await deleteTodo(id);
    setTodos(todos.filter((t) => t._id !== id));
  };

  const editTodo = async (id, newText) => {
    const updated = await updateTodo(id, { text: newText });
    setTodos(todos.map((t) => (t._id === id ? updated : t)));
  };

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  if (!user) return <Login onLogin={handleLogin} />;

  return (
    <div className="min-h-screen bg-[#0e0e12] text-red-400 font-['Syne',sans-serif] px-4 py-14">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-fuchsia-500/20 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-xl mx-auto">
        <div className="mb-10 flex justify-between items-start">
          <div>
            <p className="text-xs tracking-[0.3em] text-violet-400 uppercase mb-2">
              Stay Organised
            </p>
            <h1 className="text-5xl font-black tracking-tight leading-none">
              My{" "}
              <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                Tasks
              </span>
            </h1>
          </div>
          <button
            onClick={handleLogout}
            className="text-xs text-zinc-500 hover:text-red-400 transition-colors tracking-widest uppercase mt-2"
          >
            Logout
          </button>
        </div>

        <TodoStats todos={todos} />
        <TodoInput onAdd={addTodo} />
        <TodoFilter filter={filter} setFilter={setFilter} />
        <TodoList
          todos={filtered}
          onToggle={toggleTodo}
          onDelete={deleteTodoById}
          onEdit={editTodo}
        />

        {todos.some((t) => t.completed) && (
          <div className="mt-6 text-center">
            <button
              onClick={() => setTodos(todos.filter((t) => !t.completed))}
              className="text-xs text-zinc-500 hover:text-fuchsia-400 transition-colors tracking-widest uppercase"
            >
              Clear completed
            </button>
          </div>
        )}
      </div>
    </div>
  );
}