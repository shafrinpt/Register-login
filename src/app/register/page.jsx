"use client";
import { useState } from "react";

export default function RegisterPage() {
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: e.target.name.value,
        email: e.target.email.value,
        password: e.target.password.value,
      }),
    });

    const data = await res.json();
    setMsg(data.message);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-96 p-6 shadow-md rounded space-y-4"
      >
        <h1 className="text-xl font-bold text-center">Register</h1>

        <div>
          <label>Name</label>
          <input
            name="name"
            className="border p-2 w-full"
            placeholder="Name"
          />
        </div>

        <div>
          <label>Email</label>
          <input
            name="email"
            className="border p-2 w-full"
            placeholder="Email"
          />
        </div>

        <div>
          <label>Password</label>
          <input
            name="password"
            type="password"
            className="border p-2 w-full"
            placeholder="Password"
          />
        </div>

        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Register
        </button>

        {msg && <p className="text-center text-sm">{msg}</p>}
      </form>
    </div>
  );
}
