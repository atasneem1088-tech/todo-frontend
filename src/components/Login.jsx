import { useState } from "react";
import { loginUser, registerUser, saveToken } from "../api";

export default function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!email || !password) return setError("Sab fields bharein!");

    let data;
    if (isRegister) {
      data = await registerUser(name, email, password);
    } else {
      data = await loginUser(email, password);
    }

    if (data.token) {
      saveToken(data.token);
      onLogin(data.user);
    } else {
      setError(data.message || "Kuch galat hua!");
    }
  };

  return (
    <div className="min-h-screen bg-[#0e0e12] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-8">
        <h2 className="text-3xl font-black text-white mb-2">
          {isRegister ? "Register" : "Login"}
        </h2>
        <p className="text-zinc-500 text-sm mb-6">
          {isRegister ? "Naya account banao" : "Apne account mein login karo"}
        </p>

        {error && (
          <p className="text-red-400 text-sm mb-4 bg-red-400/10 px-3 py-2 rounded-lg">
            {error}
          </p>
        )}

        {isRegister && (
          <input
            type="text"
            placeholder="Naam"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none mb-3 focus:border-violet-500"
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none mb-3 focus:border-violet-500"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none mb-6 focus:border-violet-500"
        />

        <button
          onClick={handleSubmit}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold text-sm tracking-widest uppercase hover:opacity-90 transition"
        >
          {isRegister ? "Register" : "Login"}
        </button>

        <p className="text-center text-zinc-500 text-sm mt-4">
          {isRegister ? "Pehle se account hai?" : "Account nahi hai?"}{" "}
          <button
            onClick={() => { setIsRegister(!isRegister); setError(""); }}
            className="text-violet-400 hover:text-violet-300"
          >
            {isRegister ? "Login karo" : "Register karo"}
          </button>
        </p>
      </div>
    </div>
  );
}