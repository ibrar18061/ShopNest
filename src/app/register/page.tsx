
"use client";

import Link from "next/link";
import { useState } from "react";
import { UserRound, Mail, Phone, LockKeyhole } from "lucide-react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (password.length < 6) {
      alert("Password must contain at least 6 characters.");
      return;
    }

    alert("Registration form is working! Supabase will be connected later.");
  };

  return (
    <main className="min-h-screen bg-[#090909] text-white flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-lg bg-[#171717] border border-[#c6a15b]/40 rounded-xl p-8">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#c6a15b]">
            ShopNest
          </h1>

          <h2 className="text-2xl font-semibold mt-5">
            Create Account
          </h2>

          <p className="text-gray-400 mt-2">
            Join ShopNest and start shopping.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">

          <div>
            <label className="block mb-2 text-sm">Full Name</label>
            <div className="flex items-center bg-[#090909] border border-gray-600 rounded px-3">
              <UserRound size={18} className="text-[#c6a15b]" />
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent p-3 outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 text-sm">Email Address</label>
            <div className="flex items-center bg-[#090909] border border-gray-600 rounded px-3">
              <Mail size={18} className="text-[#c6a15b]" />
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
            <label className="block mb-2 text-sm">Phone Number</label>
            <div className="flex items-center bg-[#090909] border border-gray-600 rounded px-3">
              <Phone size={18} className="text-[#c6a15b]" />
              <input
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-transparent p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 text-sm">Password</label>
            <div className="flex items-center bg-[#090909] border border-gray-600 rounded px-3">
              <LockKeyhole size={18} className="text-[#c6a15b]" />
              <input
                type="password"
                placeholder="Create password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent p-3 outline-none"
                minLength={6}
                required
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 text-sm">Confirm Password</label>
            <div className="flex items-center bg-[#090909] border border-gray-600 rounded px-3">
              <LockKeyhole size={18} className="text-[#c6a15b]" />
              <input
                type="password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-transparent p-3 outline-none"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#c6a15b] text-black py-3 rounded font-bold hover:bg-[#dfbd78] mt-3"
          >
            Create Account
          </button>

        </form>

        <p className="text-center text-gray-400 mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-[#c6a15b] hover:underline">
            Login
          </Link>
        </p>

      </div>
    </main>
  );
}
