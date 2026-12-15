
"use client";

import Link from "next/link";
import { useState } from "react";
import { UserRound, LockKeyhole } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill in all fields.");
      return;
    }

    alert("Login page is working! Authentication will be connected later.");
  };

  return (
    <main className="min-h-screen bg-[#090909] text-white flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md bg-[#171717] border border-[#c6a15b]/40 rounded-xl p-8">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#c6a15b]">
            ShopNest
          </h1>
          <h2 className="text-2xl font-semibold mt-5">
            Welcome Back
          </h2>
          <p className="text-gray-400 mt-2">
            Login to your account to continue shopping.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label className="block mb-2 text-sm">Email Address</label>
            <div className="flex items-center bg-[#090909] border border-gray-600 rounded px-3">
              <UserRound size={18} className="text-[#c6a15b]" />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent p-3 outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 text-sm">Password</label>
            <div className="flex items-center bg-[#090909] border border-gray-600 rounded px-3">
              <LockKeyhole size={18} className="text-[#c6a15b]" />
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent p-3 outline-none"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#c6a15b] text-black py-3 rounded font-bold hover:bg-[#dfbd78]"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-400 mt-7">
          Don't have an account?{" "}
          <Link href="/register" className="text-[#c6a15b] hover:underline">
            Register
          </Link>
        </p>

      </div>
    </main>
  );
}
