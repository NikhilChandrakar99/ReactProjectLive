import React from 'react';
import { useNavigate } from 'react-router-dom';
import CodeIcon from '@mui/icons-material/Code';

export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <section className="flex flex-col items-center justify-center py-20 px-4 bg-[#dfe1e7] dark:bg-gray-900 transition-colors duration-500">
      {/* Main card */}
      <div
        className="max-w-6xl w-full rounded-2xl p-12
        bg-[#8d96be] dark:bg-gray-800 
        shadow-[1px_1px_3px_#6c7390,_-1px_-1px_3px_#aeb5dc]
        dark:shadow-[0_0_15px_rgba(0,255,255,0.15)]
        transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] 
        hover:shadow-[3px_3px_5px_#6c7390,_-1px_-1px_5px_#aeb5dc]
        dark:hover:shadow-[0_0_25px_rgba(0,255,255,0.25)]
        hover:scale-[1.015]"
      >
        <div className="flex flex-col md:flex-row items-center gap-9">
          {/* Left Content */}
          <div className="flex-1">
            <h1 className="text-4xl font-extrabold text-white dark:text-cyan-400 mb-4">
              Welcome to Code Scanner
            </h1>
            <p className="text-[#3b3a37] dark:text-gray-300 mb-6 leading-relaxed">
              Advanced <strong>vulnerability</strong> detection powered by Large
              Language Models
            </p>
            <div className="flex items-center gap-3">
             <button
  onClick={() => navigate('/editor')}
  className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-lg
    border border-slate-300 dark:border-gray-600
    text-slate-600 dark:text-gray-200 font-medium
    transition-all duration-300 ease-out
    hover:border-slate-400 hover:bg-slate-100/50 dark:hover:bg-gray-700/50
    hover:shadow-[0_2px_8px_rgba(0,0,0,0.1)]
    hover:scale-[1.05] active:scale-95"
>
  {/* Glassy reflection effect */}
  <span className="absolute inset-0 z-0 overflow-hidden">
    <span className="absolute h-[150%] w-[50px] bg-white opacity-10 rotate-[25deg] -left-[75px] 
      group-hover:left-[110%] transition-all duration-700 ease-in-out"
    />
  </span>

  <CodeIcon className="relative z-10 text-slate-600 dark:text-cyan-400" />
  <span className="relative z-10">Open Editor</span>
</button>


              <a
                href="#features"
                className="text-sm text-slate-700 dark:text-gray-300 hover:underline"
              >
                Learn more
              </a>
            </div>
          </div>

          {/* Right Code Preview */}
          <div className="flex-1">
            <div
              className="relative bg-slate-900 text-slate-100 dark:bg-gray-950 dark:text-gray-200 p-4 rounded-lg editor-font overflow-hidden"
              style={{ minHeight: 200 }}
            >
              {/* Blue scanning line */}
              <div className="absolute left-0 w-full h-[2px] bg-sky-400/70 shadow-[0_0_8px_2px_rgba(56,189,248,0.6)] animate-scan" />

              <div className="text-xs text-slate-400 mb-7">example.js</div>

              <pre className="whitespace-pre-wrap text-sm">
{`def check_input(user_data):
    # Vulnerability detected
    query = "SELECT * FROM users WHERE id = " + user_data
    cursor.execute(query)  // SQL Injection Risk`}
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Features area directly after card */}
      <div id="features" className="mt-20 max-w-7xl w-full text-center">
        <h2 className="text-4xl font-extrabold mb-12 text-[#1f2f3a] dark:text-cyan-400">
          Key Features
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
          {[
            {
              icon: '🔍',
              title: 'Malicious Code Detection',
              desc: 'Advanced pattern recognition to identify potential threats and vulnerabilities',
            },
            {
              icon: '🛡️',
              title: 'Real-time Analysis',
              desc: 'Instant feedback as you code with IDE integration',
            },
            {
              icon: '⚡',
              title: 'Automated Fixes',
              desc: 'Smart suggestions and automated patches for common vulnerabilities',
            },
            {
              icon: '📊',
              title: 'Detailed Reports',
              desc: 'Comprehensive security analysis with actionable insights',
            },
          ].map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-2xl shadow-lg cursor-pointer 
                bg-white/30 dark:bg-gray-800/50 
                backdrop-blur-lg border border-white/40 dark:border-gray-700 
                transition-all duration-500 hover:scale-105 hover:shadow-2xl
                hover:bg-white/40 dark:hover:bg-gray-700/70"
            >
              <div className="mb-4 flex justify-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl 
                  bg-gradient-to-br from-white/60 to-white/20 dark:from-gray-700 dark:to-gray-900 shadow-inner">
                  {f.icon}
                </div>
              </div>
              <h3 className="font-semibold text-base mb-2 text-[#04202a] dark:text-gray-200">
                {f.title}
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-400 opacity-80">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
