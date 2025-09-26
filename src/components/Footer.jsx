import React from 'react';
import GitHubIcon from '@mui/icons-material/GitHub';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

export default function Footer({ darkMode }) {
  return (
    <footer
      className={`w-full border-t transition-colors duration-500 ${
        darkMode ? "bg-gray-900 border-gray-700 text-gray-400" : "bg-slate-50 border-gray-200 text-slate-600"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between">
        <div className="text-sm">© {new Date().getFullYear()} DevEditor. All rights reserved.</div>
        <div className="flex items-center gap-3">
          <a href="#" aria-label="GitHub" className="p-2 rounded hover:bg-slate-200 dark:hover:bg-gray-700"><GitHubIcon /></a>
          <a href="#" aria-label="Twitter" className="p-2 rounded hover:bg-slate-200 dark:hover:bg-gray-700"><TwitterIcon /></a>
          <a href="#" aria-label="LinkedIn" className="p-2 rounded hover:bg-slate-200 dark:hover:bg-gray-700"><LinkedInIcon /></a>
        </div>
      </div>
    </footer>
  );
}
