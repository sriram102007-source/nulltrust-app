"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type AccessPolicy = {
  token: string;
  contactEmail: string;
  expiryTime: number;
  maxAccessCount: number;
  usedCount: number;
  status: "active" | "expired";
};

const POLICIES_KEY = "access_policies";

export default function AccessPage() {
  const { token } = useParams<{ token: string }>();
  const router = useRouter();

  const [status, setStatus] = useState<
    "checking" | "granted" | "denied"
  >("checking");
  const [reason, setReason] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem(POLICIES_KEY);
    if (!raw) {
      setStatus("denied");
      setReason("No access policy found");
      return;
    }

    const policies: AccessPolicy[] = JSON.parse(raw);
    const policy = policies.find(p => p.token === token);

    if (!policy) {
      setStatus("denied");
      setReason("Invalid or unknown link");
      return;
    }

    if (Date.now() > policy.expiryTime) {
      policy.status = "expired";
      setStatus("denied");
      setReason("Link has expired");
    } else if (policy.usedCount >= policy.maxAccessCount) {
      setStatus("denied");
      setReason("Access already used");
    } else {
      // Grant access
      policy.usedCount += 1;

      localStorage.setItem(POLICIES_KEY, JSON.stringify(policies));
      setStatus("granted");
    }
  }, [token]);

  if (status === "checking") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Checking access…
      </div>
    );
  }

  if (status === "denied") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-xl shadow text-center">
          <h1 className="text-xl font-bold text-red-600 mb-3">
            Access Denied
          </h1>
          <p className="text-gray-600">{reason}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow text-center">
        <h1 className="text-xl font-bold text-green-600 mb-4">
          Access Granted
        </h1>
        <button
          onClick={() => router.push("/download")}
          className="bg-black text-white px-6 py-2 rounded-lg"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
