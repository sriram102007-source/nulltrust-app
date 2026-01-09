"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 
    function handleLogin() {
  if (!email || !password) {
    alert("Email and password are required");
    return;
  }

  // Zero-Trust auth flag
  document.cookie = "nulltrust-auth=true; path=/";

  router.push("/dashboard");
}

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#4b1d1d]">
      <div className="bg-white w-96 p-8 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold text-center text-[#4b1d1d] mb-6">
          Null Trust
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-lg"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 px-4 py-2 border rounded-lg"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-[#4b1d1d] text-white py-2 rounded-lg hover:opacity-90"
        >
          Secure Login
        </button>
      </div>
    </div>
  );
}
