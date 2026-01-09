"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DownloadPage() {
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState(10);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(t => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) {
      router.push("/");
    }
  }, [timeLeft, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow text-center">
        <h1 className="text-xl font-bold mb-4">
          Temporary Access
        </h1>

        <p className="mb-6">
          File expires in <strong>{timeLeft}s</strong>
        </p>

        <button className="bg-green-600 text-white px-6 py-2 rounded-lg">
          Download File
        </button>
      </div>
    </div>
  );
}
