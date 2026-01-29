import React from "react";
const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-xl w-96">
        <h2 className="text-2xl font-bold text-center mb-6 text-black dark:text-white">
          Login
        </h2>

        <input className="w-full border p-3 mb-4 rounded" placeholder="Email" />
        <input className="w-full border p-3 mb-4 rounded" placeholder="Password" type="password" />

        <button className="w-full bg-orange-500 py-3 rounded text-white font-semibold">
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
