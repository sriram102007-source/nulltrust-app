"use client";

import { useRef, useState } from "react";

export default function ContactRow({
  name,
  email,
}: {
  name: string;
  email: string;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);

  return (
    <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow mb-3">
      <div>
        <p className="font-semibold">{name}</p>
        <p className="text-sm text-gray-500">{email}</p>
      </div>

      <div className="flex items-center gap-3">
        {/* Add File */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="px-4 py-2 rounded-lg border bg-gray-50 hover:bg-gray-100 text-sm"
        >
          Add File
        </button>

        <input
          ref={fileInputRef}
          type="file"
          hidden
          onChange={(e) => {
            if (e.target.files?.length) {
              setFile(e.target.files[0]);
            }
          }}
        />

        {/* Send */}
        {file && (
          <button
            onClick={() => {
              console.log("Send", file.name, "to", email);
              setFile(null);
            }}
            className="paper-plane-btn"
          >
            Send
          </button>
        )}
      </div>
    </div>
  );
}
