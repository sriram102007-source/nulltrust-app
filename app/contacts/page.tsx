"use client";

import { useState, useEffect, useRef } from "react";

/* ================= TYPES ================= */

type Contact = {
  id: number;
  name: string;
  email: string;
};

type AccessPolicy = {
  token: string;
  contactEmail: string;
  expiryTime: number;
  maxAccessCount: number;
  usedCount: number;
  status: "active" | "expired";
};

/* ================= STORAGE KEYS ================= */

const CONTACTS_KEY = "contacts";
const POLICIES_KEY = "access_policies";

/* ================= COMPONENT ================= */

export default function ContactsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Contacts WITHOUT files (safe for localStorage)
  const [contacts, setContacts] = useState<Contact[]>([]);

  // Files stored ONLY in memory (important fix)
  const [files, setFiles] = useState<Record<number, File | null>>({});

  const fileInputRefs = useRef<Record<number, HTMLInputElement | null>>({});

  /* ================= LOAD CONTACTS ================= */

  useEffect(() => {
    const saved = localStorage.getItem(CONTACTS_KEY);
    if (saved) {
      setContacts(JSON.parse(saved));
    }
  }, []);

  /* ================= SAVE CONTACTS ================= */

  useEffect(() => {
    localStorage.setItem(CONTACTS_KEY, JSON.stringify(contacts));
  }, [contacts]);

  /* ================= ACTIONS ================= */

  function addContact() {
    if (!name || !email) return;

    setContacts(prev => [
      ...prev,
      { id: Date.now(), name, email },
    ]);

    setName("");
    setEmail("");
  }

  function deleteContact(id: number) {
    setContacts(prev => prev.filter(c => c.id !== id));

    // also clear any selected file
    setFiles(prev => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  }

  function selectFile(contactId: number, file: File) {
    setFiles(prev => ({
      ...prev,
      [contactId]: file,
    }));
  }

  /* ================= SEND FILE (CREATE POLICY) ================= */

  function sendFile(contactId: number) {
    const contact = contacts.find(c => c.id === contactId);
    const file = files[contactId];

    if (!contact || !file) return;

    const token = crypto.randomUUID();

    const policy: AccessPolicy = {
      token,
      contactEmail: contact.email,
      expiryTime: Date.now() + 10 * 60 * 1000, // 10 minutes
      maxAccessCount: 1,
      usedCount: 0,
      status: "active",
    };

    const existingPolicies: AccessPolicy[] =
      JSON.parse(localStorage.getItem(POLICIES_KEY) || "[]");

    localStorage.setItem(
      POLICIES_KEY,
      JSON.stringify([...existingPolicies, policy])
    );

    const accessLink = `${window.location.origin}/access/${token}`;

    alert(`Secure access link created:\n\n${accessLink}`);

    // Clear file after sending
    setFiles(prev => ({
      ...prev,
      [contactId]: null,
    }));
  }

  /* ================= UI ================= */

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-10">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-md p-10">
        <h1 className="text-3xl font-semibold mb-8">Contacts</h1>

        {/* ADD CONTACT */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <input
            placeholder="Name"
            value={name}
            onChange={e => setName(e.target.value)}
            className="border rounded-lg px-4 py-3"
          />
          <input
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="border rounded-lg px-4 py-3"
          />
          <button
            onClick={addContact}
            className="bg-black text-white rounded-lg px-6 py-3"
          >
            Add Contact
          </button>
        </div>

        {/* CONTACT LIST */}
        <div className="rounded-xl border overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-4 text-left">Name</th>
                <th className="px-6 py-4 text-left">Email</th>
                <th className="px-6 py-4 text-center">File</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {contacts.map(contact => (
                <tr key={contact.id} className="border-t">
                  <td className="px-6 py-4">{contact.name}</td>
                  <td className="px-6 py-4">{contact.email}</td>

                  {/* ADD FILE */}
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() =>
                        fileInputRefs.current[contact.id]?.click()
                      }
                      className="px-5 py-2 bg-blue-600 text-white text-sm rounded-lg"
                    >
                      Add File
                    </button>

                    <input
                      type="file"
                      hidden
                      ref={el => {
                        if (el) fileInputRefs.current[contact.id] = el;
                      }}
                      onChange={e => {
                        const selectedFile = e.target.files?.[0];
                        if (selectedFile) {
                          selectFile(contact.id, selectedFile);
                        }
                      }}
                    />

                    {files[contact.id] && (
                      <div className="text-xs text-gray-600 mt-2">
                        {files[contact.id]!.name}
                      </div>
                    )}
                  </td>

                  {/* ACTIONS */}
                  <td className="px-6 py-4 text-right space-x-3">
                    {files[contact.id] && (
                      <button
                        onClick={() => sendFile(contact.id)}
                        className="paper-plane-btn"
                        title="Send file"
                      />
                    )}

                    <button
                      onClick={() => deleteContact(contact.id)}
                      className="delete-btn relative -top-5"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {contacts.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-10 text-center text-gray-500"
                  >
                    No contacts added yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
