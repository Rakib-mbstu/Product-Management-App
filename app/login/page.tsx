"use client";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { loginUser, logout } from "@/features/auth/authSlice";
import { z } from "zod";

const emailSchema = z.email();

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const { user, token, loading, error } = useAppSelector((state) => state.auth);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = emailSchema.safeParse(email);
    if (!result.success) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError(null);
    dispatch(loginUser(email));
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <div className="max-w-sm w-full p-6 rounded shadow" style={{ background: "var(--background)" }}>
        <h1 className="text-2xl font-bold mb-4 text-primary">{!token?'Login with with email':'Logged In'}</h1>
        {token ? (
          <div>
            <p className="mb-2">
              Signed in as <span className="font-mono">{user?.email}</span>
            </p>
            <button
              className="bg-accent text-white px-4 py-2 rounded"
              onClick={() => dispatch(logout())}
            >
              Logout
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <label className="block mb-2 font-semibold" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="border px-3 py-2 rounded w-full mb-2"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
              style={{ background: "var(--background)", color: "var(--foreground)" }}
            />
            {emailError && (
              <p className="text-accent mb-2">{emailError}</p>
            )}
            <button
              type="submit"
              className="bg-primary text-white px-4 py-2 rounded w-full"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
            {error && (
              <p className="text-accent mt-2">{error}</p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}