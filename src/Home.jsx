import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

import About from "./About";
import Experience from "./right-side/Experience";
import ExperienceDetails from "./right-side/ExperienceDetails";
import Stack from "./right-side/Stack";
import StackDetails from "./right-side/StackDetails";
import Certification from "./right-side/Certification";
import Projects from "./right-side/Projects";

export default function Home() {
  const [activeView, setActiveView] = useState("home");

  // Light mode is the default for first-time visitors.
  // Previously selected themes are remembered.
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";

    document.body.style.backgroundColor = isDark ? "#0a0a0a" : "#ffffff";

    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((currentTheme) => !currentTheme);
  };

  return (
    <div
      className="
        w-full min-h-screen
        bg-white text-gray-900
        dark:bg-[#0a0a0a] dark:text-gray-100
        transition-colors duration-300
      "
    >
      {/* Theme Toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        aria-pressed={isDark}
        title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="
          fixed top-5 right-5 z-50
          flex items-center justify-center
          w-10 h-10 sm:w-11 sm:h-11
          rounded-full
          border border-gray-300 dark:border-gray-700
          bg-white dark:bg-[#171717]
          text-gray-800 dark:text-yellow-300
          shadow-md
          hover:bg-gray-100 dark:hover:bg-[#262626]
          transition-all duration-200
          focus:outline-none focus:ring-2
          focus:ring-gray-400 dark:focus:ring-gray-500
          cursor-pointer
        "
      >
        {isDark ? <Sun size={19} /> : <Moon size={19} />}
      </button>

      {/* Left Side */}
      <aside
        className="
          w-full px-6 py-6
          md:fixed md:top-0 md:left-0
          md:w-1/2 md:h-screen
          md:flex md:items-center md:justify-end
          md:px-0 md:py-0
          lg:ml-10
        "
      >
        <div className="w-full max-w-xl pt-12 md:pt-0">
          <About />
        </div>
      </aside>

      {/* Right Side */}
      <main
        className="
          w-full
          md:ml-[50%] md:w-1/2
          md:min-h-screen
          md:flex md:items-center md:justify-start
          px-6 py-6
        "
      >
        <div className="w-full max-w-xl flex flex-col gap-4 mt-3">
          {activeView === "home" && (
            <>
              <Stack onMoreClick={() => setActiveView("stack")} />

              <Experience onViewDetails={() => setActiveView("experience")} />

              <Projects />

              <Certification />
            </>
          )}

          {activeView === "experience" && (
            <ExperienceDetails onBack={() => setActiveView("home")} />
          )}

          {activeView === "stack" && (
            <StackDetails onBack={() => setActiveView("home")} />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer
        className="
          w-full h-14
          flex items-center justify-center
          text-sm text-gray-500 dark:text-gray-400
          transition-colors duration-300
        "
      >
        © 2024 Albert Pangan
      </footer>
    </div>
  );
}
