import React from 'react'

const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <form className="shadow-md p-6 rounded flex flex-col gap-4">
        <h1 className="text-center text-xl font-bold">Register</h1>

        <input
          type="text"
          placeholder="Name"
          className="border px-3 py-2 rounded"
        />
        <input
          type="email"
          placeholder="Email"
          className="border px-3 py-2 rounded"
        />
        <input
          type="password"
          placeholder="Password"
          className="border px-3 py-2 rounded"
        />
        <button className="bg-gray-500 text-white py-2 rounded">
          Register
        </button>
      </form>
    </div>
  );
};




export default Register