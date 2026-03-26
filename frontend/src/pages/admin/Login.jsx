import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminApi } from "../../lib/adminApi";

export default function Login() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [loginForm, setLoginForm] = useState({
    username: "",
    password: "",
  });

  const [registerForm, setRegisterForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await adminApi.login(loginForm.username, loginForm.password);
      navigate("/admin");
    } catch (err) {
      setError(err?.response?.data?.detail || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await adminApi.register(
        registerForm.username,
        registerForm.email,
        registerForm.password
      );
      await adminApi.login(registerForm.username, registerForm.password);
      navigate("/admin");
    } catch (err) {
      setError(err?.response?.data?.detail || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-2xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Admin Panel</h1>
          <p className="text-white/60 mt-2">
            Sign in to manage portfolio and products.
          </p>
        </div>

        <div className="flex gap-2 mb-6">
          <button
            className={`flex-1 rounded-xl px-4 py-2 ${
              mode === "login" ? "bg-indigo-600" : "bg-white/10"
            }`}
            onClick={() => setMode("login")}
            type="button"
          >
            Login
          </button>
          <button
            className={`flex-1 rounded-xl px-4 py-2 ${
              mode === "register" ? "bg-indigo-600" : "bg-white/10"
            }`}
            onClick={() => setMode("register")}
            type="button"
          >
            Register
          </button>
        </div>

        {error ? (
          <div className="mb-4 rounded-lg bg-red-500/15 border border-red-500/30 px-4 py-3 text-sm">
            {error}
          </div>
        ) : null}

        {mode === "login" ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3 outline-none"
              placeholder="Username"
              value={loginForm.username}
              onChange={(e) =>
                setLoginForm((prev) => ({ ...prev, username: e.target.value }))
              }
            />
            <input
              type="password"
              className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3 outline-none"
              placeholder="Password"
              value={loginForm.password}
              onChange={(e) =>
                setLoginForm((prev) => ({ ...prev, password: e.target.value }))
              }
            />
            <button
              disabled={loading}
              className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-500 transition px-4 py-3 font-semibold disabled:opacity-60"
              type="submit"
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4">
            <input
              className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3 outline-none"
              placeholder="Username"
              value={registerForm.username}
              onChange={(e) =>
                setRegisterForm((prev) => ({ ...prev, username: e.target.value }))
              }
            />
            <input
              className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3 outline-none"
              placeholder="Email"
              value={registerForm.email}
              onChange={(e) =>
                setRegisterForm((prev) => ({ ...prev, email: e.target.value }))
              }
            />
            <input
              type="password"
              className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3 outline-none"
              placeholder="Password"
              value={registerForm.password}
              onChange={(e) =>
                setRegisterForm((prev) => ({ ...prev, password: e.target.value }))
              }
            />
            <button
              disabled={loading}
              className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-500 transition px-4 py-3 font-semibold disabled:opacity-60"
              type="submit"
            >
              {loading ? "Creating admin..." : "Register Admin"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}