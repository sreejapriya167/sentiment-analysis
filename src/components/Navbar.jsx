import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClasses =
    "block cursor-pointer hover:text-blue-400 transition";
  const activeClasses = "text-blue-400 font-semibold";

  return (
    <aside className="w-56 bg-slate-900 text-white flex flex-col justify-between p-5 min-h-screen">
      <div>
        <h2 className="text-xl font-bold mb-6">SentimentLens</h2>
        <ul className="space-y-4">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? `${linkClasses} ${activeClasses}` : linkClasses
              }
            >
              🏠 Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive ? `${linkClasses} ${activeClasses}` : linkClasses
              }
            >
              📊 Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/uploaddata"
              className={({ isActive }) =>
                isActive ? `${linkClasses} ${activeClasses}` : linkClasses
              }
            >
              📂 Upload Data
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/insights"
              className={({ isActive }) =>
                isActive ? `${linkClasses} ${activeClasses}` : linkClasses
              }
            >
              💡 Insights
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                isActive ? `${linkClasses} ${activeClasses}` : linkClasses
              }
            >
              ⚙ Settings
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                isActive ? `${linkClasses} ${activeClasses}` : linkClasses
              }
            >
              👤 Profile
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Dark Mode Toggle */}
      <div className="p-4 bg-white rounded-lg shadow-sm">
        <div className="text-sm text-gray-800">
          <label className="flex items-center justify-between cursor-pointer">
            <span>Dark Mode</span>
            <div className="relative inline-flex items-center">
              <input type="checkbox" className="hidden peer" />
              <div className="w-9 h-5 bg-gray-200 peer-checked:bg-blue-600 rounded-full peer-checked:after:bg-blue-200 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:h-4 after:w-4 after:rounded-full after:shadow-md after:transition-all after:duration-300 peer-checked:after:translate-x-4"></div>
            </div>
          </label>
          <p className="text-xs text-gray-500 mt-1">Toggle dark mode theme</p>
        </div>
      </div>
    </aside>
  );
}
