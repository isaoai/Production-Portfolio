import { ArrowLeft } from "lucide-react";
import { technicalSkills } from "../constants/PersonalData";

export default function StackDetails({ onBack }) {
  return (
    <section className="w-full">
      {/* Back Button */}
      <button
        type="button"
        onClick={onBack}
        className="
          flex items-center gap-2
          text-sm text-gray-500
          hover:text-white
          transition-colors mb-8
        "
      >
        <ArrowLeft size={16} />
        Back
      </button>

      {/* Header */}
      <header className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold">Tech Stack</h1>

        <p className="mt-4 text-sm sm:text-base text-gray-500 leading-relaxed max-w-lg">
          The tools, frameworks, and platforms I've used throughout my
          professional work and personal projects.
        </p>
      </header>

      {/* Technical Skills */}
      <div className="flex flex-col gap-8">
        {Object.entries(technicalSkills).map(([category, skills]) => (
          <div
            key={category}
            className="
                grid grid-cols-1
                sm:grid-cols-[120px_1fr]
                gap-3 sm:gap-5
              "
          >
            {/* Category */}
            <div>
              <h2 className="text-sm font-semibold text-gray-300">
                {category}
              </h2>
            </div>

            {/* Skills List */}
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="
                      border border-gray-400
                      rounded-md px-3 py-2
                      text-xs sm:text-sm
                      text-gray-400
                      hover:text-white
                      hover:border-gray-200
                      transition-colors
                    "
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
