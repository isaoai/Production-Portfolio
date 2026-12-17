
import { useState } from "react";

import About from "./About";
import Experience from "./right-side/Experience";
import ExperienceDetails from "./right-side/ExperienceDetails";
import Stack from "./right-side/Stack";
import Certification from "./right-side/Certification";

export default function Home() {
  const [showFullExperience, setShowFullExperience] = useState(false);

  return (
    <div className="w-full min-h-screen">
      {/* Left Side - Remains unchanged */}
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
        <div className="w-full max-w-xl">
          <About />
        </div>
      </aside>

      {/* Right Side - Content changes based on state */}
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
          {showFullExperience ? (
            <ExperienceDetails
              onBack={() => setShowFullExperience(false)}
            />
          ) : (
            <>
              <Stack />

              <Experience
                onViewDetails={() => setShowFullExperience(true)}
              />

              <Certification />
            </>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer
        className="
          w-full h-14
          flex items-center justify-center
          text-sm text-gray-500
        "
      >
        © 2024 Albert Pangan
      </footer>
    </div>
  );
}
