// src/components/ScanResultModal.jsx
import React from "react";

export default function ScanResultModal({ darkMode, onClose, results }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={`relative p-8 rounded-2xl w-full max-w-3xl shadow-2xl transition-transform transform scale-100 ${
          darkMode ? "bg-gray-800 text-gray-200" : "bg-white text-gray-800"
        }`}
      >
        <h3 className="text-2xl font-bold mb-6">Scan Results</h3>

        {/* Example Results */}
        <div className="space-y-4 text-base leading-relaxed">
          {results?.length ? (
            results.map((item, i) => (
              <div
                key={i}
                className={`p-4 rounded-lg ${
                  darkMode ? "bg-gray-700" : "bg-gray-100"
                }`}
              >
                {item}
              </div>
            ))
          ) : (
            <p className="text-lg opacity-70">No issues found 🎉</p>
          )}
        </div>

        <div className="flex justify-end mt-8">
          <button
            onClick={onClose}
            className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-base font-medium transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
