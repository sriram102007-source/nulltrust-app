"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function VerifyPage() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const router = useRouter();

  const verifyIdentity = () => {
    if (!email || !otp) return;

    // Simulated verification
    sessionStorage.setItem("verified_user", email);
    router.push("/download");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow max-w-md w-full">
        <h1 className="text-xl font-semibold mb-4">
          Verify Identity
        </h1>

        <input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="border rounded-lg px-4 py-2 w-full mb-4"
        />

        <input
          placeholder="OTP (demo: 123456)"
          value={otp}
          onChange={e => setOtp(e.target.value)}
          className="border rounded-lg px-4 py-2 w-full mb-6"
        />

        <button
          onClick={verifyIdentity}
          className="w-full bg-black text-white py-2 rounded-lg"
        >
          Verify & Continue
        </button>
      </div>
    </div>
  );
}
