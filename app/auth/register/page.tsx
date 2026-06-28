"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useAuth } from "@/lib/auth";

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) return toast.error("Name must have at least 2 characters");
    if (!email.includes("@")) return toast.error("Email is invalid");
    if (password.length < 6) return toast.error("Password must have at least 6 characters");
    setLoading(true);
    try { await register(name, email, password); router.push("/dashboard"); }
    catch (err) { toast.error(err instanceof Error ? err.message : "Registration failed"); }
    finally { setLoading(false); }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <div className="card-gradient mx-auto max-w-md">
        <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Create Account
        </h1>
        <p className="text-slate-500 mb-6">Join us to start shopping and manage your orders</p>
        <form onSubmit={submit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2 text-slate-700">Full name</label>
            <input 
              className="input" 
              placeholder="John Doe" 
              value={name} 
              onChange={e => setName(e.target.value)} 
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-slate-700">Email</label>
            <input 
              className="input" 
              type="email" 
              placeholder="you@example.com" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-slate-700">Password</label>
            <input 
              className="input" 
              type="password" 
              placeholder="••••••••" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
            />
          </div>
          <button disabled={loading} className="btn-primary w-full py-3">
            {loading ? "Creating..." : "Register"}
          </button>
        </form>
      </div>
    </main>
  );
}
