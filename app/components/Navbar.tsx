"use client";

import { useRouter, usePathname } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    router.push("/login");
  }

  function linkClass(path: string) {
    return pathname === path
      ? "text-white font-medium"
      : "text-gray-300 hover:text-white";
  }

  return (
    <nav className="w-full bg-[#4b1d1d] px-10 py-4 flex justify-between items-center">
      <h1 className="text-white text-xl font-semibold">
        Null Trust
      </h1>

      <div className="flex items-center space-x-8">
        <button
          onClick={() => router.push("/dashboard")}
          className={linkClass("/dashboard")}
        >
          Dashboard
        </button>

        <button
          onClick={() => router.push("/contacts")}
          className={linkClass("/contacts")}
        >
          Contacts
        </button>

        <button
          onClick={logout}
          className="bg-red-600 px-4 py-2 rounded-lg text-white hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
