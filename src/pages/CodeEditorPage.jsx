// src/pages/CodeEditorPage.jsx
import React, { useState, useMemo, useEffect } from "react";
import Editor from "react-simple-code-editor";
import Prism from "prismjs";
import { FaPlay, FaTrash, FaFileImport } from "react-icons/fa";
import WebFont from "webfontloader";

import "prismjs/components/prism-javascript";
import "prismjs/themes/prism-tomorrow.css";

export default function CodeEditorPage({ darkMode }) {
  const [code, setCode] = useState(`// Start typing your JavaScript code here
function greet(name) {
  return 'Hello, ' + name;
}`);

  const lineNumbers = useMemo(
    () => Array.from({ length: code.split("\n").length }, (_, i) => i + 1),
    [code]
  );

  // Font settings
  const [fontSize, setFontSize] = useState(14);
  const [fontFamily, setFontFamily] = useState("Roboto Mono, monospace");

  const fonts = [
    "Quintessential, cursive",
    "Inter, sans-serif",
    "Lucida Console, monospace",
    "Exo 2, sans-serif",
    "Shadows Into Light, cursive",
    "Space Mono, monospace",
    "Poppins, sans-serif",
    "Roboto Mono, monospace",
  ];

  // Load Google Fonts
  useEffect(() => {
    WebFont.load({
      google: {
        families: fonts.map((f) => f.split(",")[0]),
      },
    });
  }, []);

  // Modal state
  const [showLoading, setShowLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [scanResults, setScanResults] = useState([]);

  // Actions
  const handleClear = () => setCode("");
  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setCode(event.target.result);
      reader.readAsText(file);
    }
  };

  const handleScan = () => {
    setShowLoading(true);
    setShowResult(false);

    // Simulate scan delay
    setTimeout(() => {
      setShowLoading(false);
      setScanResults([
        "✅ Function `greet` looks fine",
        "⚠️ Consider using template literals instead of string concatenation",
      ]);
      setShowResult(true);
    }, 2500);
  };

  return (
    <div
      className={`${
        darkMode ? "bg-gray-900" : "bg-[#dfe1e7]"
      } min-h-screen py-12 px-4`}
    >
      <div className="max-w-6xl mx-auto">
        {/* Main Card */}
        <div
          className={`${
            darkMode
              ? "bg-gray-800 text-gray-200 border-gray-700"
              : "bg-white bg-opacity-70 text-gray-800 border-gray-300"
          } 
          border rounded-3xl shadow-xl shadow-gray-400/20 dark:shadow-black/40 p-6 backdrop-blur-md transition-all duration-500`}
        >
          {/* Header */}
          <h2 className="text-2xl font-bold mb-6">Code Editor</h2>

          {/* Toolbar */}
          <div className="flex flex-wrap gap-4 items-center mb-6">
            {/* Font Size */}
            <label className="flex items-center gap-2 text-sm">
              Font Size:
              <input
                type="range"
                min="12"
                max="24"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-32 cursor-pointer"
              />
              <span>{fontSize}px</span>
            </label>

            {/* Font Family */}
            <label className="flex items-center gap-2 text-sm">
              Font:
              <select
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value)}
                className="px-2 py-1 rounded-md border bg-white dark:bg-gray-700 dark:text-gray-200 text-gray-800 text-sm"
              >
                {fonts.map((f) => (
                  <option
                    key={f}
                    value={f}
                    style={{ fontFamily: f, fontSize: "16px" }}
                  >
                    {f.split(",")[0]}
                  </option>
                ))}
              </select>
            </label>

            {/* Action Buttons */}
            <div className="flex gap-3 ml-auto flex-wrap">
              {[
                { label: "Scan", icon: FaPlay, action: handleScan },
                { label: "Clear", icon: FaTrash, action: handleClear },
              ].map(({ label, icon: Icon, action }) => (
                <button
                  key={label}
                  onClick={action}
                  className={`group relative flex items-center gap-2 px-5 py-2.5 rounded-lg
                    border border-gray-400 bg-transparent font-medium
                    transition-all duration-700 ease-in-out
                    hover:bg-white/30 hover:border-gray-500 hover:shadow-lg hover:scale-[1.03] active:scale-95 overflow-hidden ${
                      darkMode ? "text-gray-200" : "text-gray-700"
                    }`}
                  title={label}
                >
                  <span className="absolute inset-0 z-0 overflow-hidden">
                    <span
                      className="absolute h-[180%] w-[50px] bg-white opacity-20 rotate-[25deg] -left-[100px]
                      group-hover:left-[120%] transition-all duration-1200 ease-in-out"
                    />
                  </span>

                  <Icon className="relative z-10" />
                  <span className="relative z-10">{label}</span>
                </button>
              ))}

              {/* Import */}
              <label
                className={`group relative flex items-center gap-2 px-5 py-2.5 rounded-lg
                  border border-gray-400 bg-transparent font-medium
                  transition-all duration-500 ease-in-out
                  hover:bg-white/30 hover:border-gray-500 hover:shadow-lg hover:scale-[1.09] active:scale-90 overflow-hidden cursor-pointer ${
                    darkMode ? "text-gray-200" : "text-[gray-700]"
                  }`}
                title="Import File"
              >
                <span className="absolute inset-0 z-0 overflow-hidden">
                  <span
                    className="absolute h-[180%] w-[50px] bg-[white] opacity-20 rotate-[25deg] -left-[100px]
                    group-hover:left-[120%] transition-all duration-1200 ease-in-out"
                  />
                </span>

                <FaFileImport className="relative z-10" />
                <span className="relative z-10">Import</span>
                <input
                  type="file"
                  accept=".js,.txt,.ts"
                  className="hidden"
                  onChange={handleImport}
                />
              </label>
            </div>
          </div>

          {/* Editor Box */}
          <div
            className={`${
              darkMode
                ? "bg-[#2d3748] border-gray-600"
                : "bg-slate-900 border-slate-700"
            } rounded-lg overflow-hidden shadow-lg flex transition-colors duration-500`}
          >
            {/* Line Numbers */}
            <div
              className={`text-sm font-mono py-3 px-2 select-none border-r
              ${
                darkMode
                  ? "text-gray-400 bg-[#1e293b] border-gray-700"
                  : "text-slate-400 bg-slate-800 border-slate-700"
              }`}
            >
              {lineNumbers.map((num) => (
                <div key={num} className="h-6 flex items-center justify-end">
                  {num}
                </div>
              ))}
            </div>

            {/* Syntax Highlighted Editor */}
            <div className="w-full flex-1">
              <Editor
                value={code}
                onValueChange={setCode}
                highlight={(code) =>
                  Prism.highlight(code, Prism.languages.javascript, "javascript")
                }
                padding={12}
                textareaClassName="outline-none"
                className="h-full w-full"
                style={{
                  minHeight: "60vh",
                  maxHeight: "80vh",
                  fontSize: `${fontSize}px`,
                  fontFamily: fontFamily,
                  backgroundColor: darkMode ? "#2d3748" : "#0f172a",
                  color: "#f8fafc",
                  lineHeight: "1.5rem",
                  overflow: "auto",
                  boxShadow: darkMode
                    ? "inset 0 0 12px rgba(255,255,255,0.05)"
                    : "inset 0 0 8px rgba(0,0,0,0.3)",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Loading Modal */}
{showLoading && (
  <div className="fixed inset-0 flex items-center justify-center z-50">
    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
    <div
      className={`relative p-8 rounded-2xl w-full max-w-3xl shadow-2xl transform transition-all duration-300 scale-100 ${
        darkMode ? "bg-gray-800 text-gray-200" : "bg-white text-gray-800"
      }`}
    >
      <h3 className="text-2xl font-semibold mb-6">🔍 Scanning...</h3>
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
)}

{/* Result Modal */}
{showResult && (
  <div className="fixed inset-0 flex items-center justify-center z-50">
    <div
      className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      onClick={() => setShowResult(false)}
    />
    <div
      className={`relative p-8 rounded-2xl w-full max-w-3xl shadow-2xl transform transition-all duration-300 scale-100 ${
        darkMode ? "bg-gray-800 text-gray-200" : "bg-white text-gray-800"
      }`}
    >
      <h3 className="text-2xl font-bold mb-6">Scan Results</h3>
      <div className="space-y-4 text-base leading-relaxed">
        {scanResults.map((item, i) => (
          <div
            key={i}
            className={`p-4 rounded-lg ${
              darkMode ? "bg-gray-700" : "bg-gray-100"
            }`}
          >
            {item}
          </div>
        ))}
      </div>
      <div className="flex justify-end mt-8">
        <button
          onClick={() => setShowResult(false)}
          className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-base font-medium transition"
        >
          Close
        </button>
      </div>
    </div>
  </div>
)}

    </div>
  );
}
