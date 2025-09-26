// src/components/ScanLoadingModal.jsx
import React from "react";

export default function ScanLoadingModal({ darkMode, onClose }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={`relative p-8 rounded-2xl w-full max-w-3xl shadow-2xl ${
          darkMode ? "bg-gray-800 text-gray-200" : "bg-white text-gray-800"
        }`}
      >
        <h3 className="text-2xl font-semibold mb-6">Scanning...</h3>

        {/* Skeleton shimmer */}
        <div className="space-y-5">
          {[...Array(7)].map((_, i) => (
            <div
              key={i}
              className="h-6 rounded-md bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 animate-pulse"
            ></div>
          ))}
        </div>

        <p className="mt-6 text-base opacity-70">Analyzing your code...</p>
      </div>
    </div>
  );
}
