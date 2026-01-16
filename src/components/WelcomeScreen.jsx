// WelcomeScreen.jsx
import React from "react";

const WelcomeScreen = ({ onNext }) => {
  return (
    <div className="min-h-screen flex bg-white">
      
      {/* LEFT SIDE – Illustration */}
      <div className="flex-1 flex items-center justify-center bg-green-50">
        {/* Placeholder mascot */}
        <div className="w-64 h-64 bg-green-400 rounded-full flex items-center justify-center">
          <span className="text-white text-4xl font-bold">🐣</span>
        </div>
      </div>

      {/* RIGHT SIDE – Content */}
      <div className="flex-1 flex flex-col justify-center px-14">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          The free, fun, and effective way to learn!
        </h1>

        <button
          onClick={onNext}
          className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl mb-4 transition"
        >
          Get Started
        </button>

        <button className="border border-gray-300 hover:bg-gray-100 text-gray-700 font-semibold py-3 rounded-xl transition">
          I already have an account
        </button>
      </div>

    </div>
  );
};

export default WelcomeScreen;
