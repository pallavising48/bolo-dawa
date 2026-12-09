"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function login(u: string, p: string) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: u, password: p }),
      });
      if (res.ok) {
        const data = await res.json();
        router.push(data.redirect || "/home");
      } else {
        setError("Wrong username or password. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-orange-50 to-white px-5 pb-10">
      {/* Logo */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-20 h-20 rounded-full bg-orange-500 flex items-center justify-center shadow-lg mb-3">
          <span className="text-4xl">💊</span>
        </div>
        <h1 className="text-3xl font-bold text-orange-600">Bolo Dawa</h1>
        <p className="text-sm text-gray-500 mt-1">Your medicines, in your language</p>
      </div>

      {/* Quick-login demo cards */}
      <div className="w-full max-w-sm space-y-3 mb-6">
        <p className="text-center text-gray-600 text-sm font-medium">Demo accounts</p>

        <button
          onClick={() => login("demo", "demo123")}
          disabled={loading}
          className="w-full card flex items-center gap-4 hover:border-orange-300 active:scale-95 transition-transform cursor-pointer text-left"
        >
          <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-2xl shrink-0">
            👴
          </div>
          <div>
            <p className="font-semibold text-gray-800">Ramesh Sharma</p>
            <p className="text-sm text-gray-500">Primary user</p>
            <p className="text-xs text-orange-500 font-mono">demo / demo123</p>
          </div>
        </button>

        <button
          onClick={() => login("caregiver", "caregiver123")}
          disabled={loading}
          className="w-full card flex items-center gap-4 hover:border-orange-300 active:scale-95 transition-transform cursor-pointer text-left"
        >
          <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-2xl shrink-0">
            👩
          </div>
          <div>
            <p className="font-semibold text-gray-800">Priya (Caregiver)</p>
            <p className="text-sm text-gray-500">Read-only view</p>
            <p className="text-xs text-green-600 font-mono">caregiver / caregiver123</p>
          </div>
        </button>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-3 w-full max-w-sm mb-5">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-gray-400 text-sm">or</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      {/* Manual login */}
      <form
        className="w-full max-w-sm space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          login(username, password);
        }}
      >
        <input
          className="w-full border border-gray-300 rounded-xl px-4 py-3 text-lg outline-none focus:border-orange-400"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoCapitalize="none"
          autoComplete="username"
        />
        <input
          className="w-full border border-gray-300 rounded-xl px-4 py-3 text-lg outline-none focus:border-orange-400"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
        />
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full"
        >
          {loading ? "..." : "Login"}
        </button>
      </form>

      {/* Disclaimer */}
      <p className="text-xs text-center text-gray-400 mt-8 max-w-xs leading-relaxed">
        Works best in Chrome. Allow the microphone when asked.<br />
        Bolo Dawa uses AI and can make mistakes. Check with your doctor or pharmacist before taking any medicine.
      </p>
    </div>
  );
}
