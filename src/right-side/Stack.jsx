import { technicalSkills } from "../constants/PersonalData";

const allSkills = Object.values(technicalSkills).flat();

function pickRandomSkills(skills, count) {
  return [...skills].sort(() => 0.5 - Math.random()).slice(0, count);
}

const randomSkills = pickRandomSkills(allSkills, 8);

export default function Stack({ onMoreClick }) {
  return (
    <>
      <h1 className="font-bold">[01] &nbsp; stacks</h1>

      <div className="flex flex-wrap gap-2 mt-2">
        {randomSkills.map((skill) => (
          <p
            key={skill}
            className="inline-block border border-gray-400 rounded-md px-3 py-1 text-sm"
          >
            {skill}
          </p>
        ))}

        <button
          type="button"
          onClick={onMoreClick}
          className="
            inline-block border border-gray-400
            rounded-md px-3 py-1 text-sm
            hover:bg-gray-100 hover:text-black
            transition-colors cursor-pointer
          "
        >
          + More...
        </button>
      </div>
    </>
  );
}
