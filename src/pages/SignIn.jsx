import React from "react";
import { Link } from "react-router-dom";

const SignIn = () => {
  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md border border-[#1F1F1F] p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-6 text-center">Sign In</h2>

        <form className="space-y-5">
          <input
            type="email"
            placeholder="Email"
            className="w-full bg-transparent border border-[#1F1F1F] px-4 py-3 rounded-md text-white focus:outline-none focus:border-white"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full bg-transparent border border-[#1F1F1F] px-4 py-3 rounded-md text-white focus:outline-none focus:border-white"
          />

          <button className="w-full bg-white text-black py-3 rounded-md font-semibold">
            Sign In
          </button>
        </form>

        <p className="text-gray-400 text-sm mt-6 text-center">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-white underline">
            Sign Up
          </Link>
        </p>
      </div>
    </section>
  );
};

export default SignIn;
