
import { workExperience } from "../constants/PersonalData";
import { ArrowLeft } from "lucide-react";

function parseJobDate(dateString) {
  const months = {
    Jan: 0, Feb: 1, Mar: 2, Apr: 3,
    May: 4, Jun: 5, Jul: 6, Aug: 7,
    Sep: 8, Sept: 8, Oct: 9, Nov: 10, Dec: 11,
  };

  const match = dateString.match(/([A-Za-z]+)\s+(\d{4})/);

  if (!match) return null;

  return new Date(Number(match[2]), months[match[1]], 1);
}

function getJobDates(job) {
  const dates = job.jobHireDate.split("-").map((date) => date.trim());

  const start = parseJobDate(dates[0]);

  const end = dates[1]?.includes("Present")
    ? new Date()
    : parseJobDate(dates[1] || dates[0]);

  return { start, end };
}

function getDuration(start, end) {
  if (!start || !end) return "";

  const totalMonths =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts = [];

  if (years > 0) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (months > 0) parts.push(`${months} mo${months > 1 ? "s" : ""}`);

  return parts.length ? parts.join(" ") : "Less than a month";
}

function groupExperiences(jobs) {
  const sortedJobs = [...jobs].sort((a, b) => {
    return getJobDates(a).start - getJobDates(b).start;
  });

  const groups = [];

  sortedJobs.forEach((job) => {
    const lastGroup = groups[groups.length - 1];

    if (
      lastGroup &&
      lastGroup.company.trim().toLowerCase() ===
        job.jobCompany.trim().toLowerCase()
    ) {
      lastGroup.jobs.push(job);
    } else {
      groups.push({
        company: job.jobCompany,
        jobs: [job],
      });
    }
  });

  return groups.reverse().map((group) => ({
    ...group,
    jobs: group.jobs.reverse(),
  }));
}

export default function ExperienceDetails({ onBack }) {
  const experienceGroups = groupExperiences(workExperience);

  return (
    <section className="w-full">

      {/* Header */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-black transition-colors mb-6"
        >
          <ArrowLeft size={16} />
          BACK
        </button>

        <h1 className="text-2xl font-bold">
          Work Experience
        </h1>

        <p className="text-sm text-gray-500 mt-2">
          My professional journey, roles, and contributions.
        </p>
      </div>

      {/* Experience */}
      <div className="flex flex-col gap-8">

        {experienceGroups.map((group, index) => {
          const allDates = group.jobs.map(getJobDates);

          const companyStart = allDates.reduce(
            (earliest, current) =>
              current.start < earliest ? current.start : earliest,
            allDates[0].start
          );

          const companyEnd = allDates.reduce(
            (latest, current) =>
              current.end > latest ? current.end : latest,
            allDates[0].end
          );

          const companyDuration = getDuration(
            companyStart,
            companyEnd
          );

          const locations = [
            ...new Set(
              group.jobs.map((job) => job.jobLocation).filter(Boolean)
            ),
          ];

          const jobTypes = [
            ...new Set(
              group.jobs.map((job) => job.jobType).filter(Boolean)
            ),
          ];

          const hasMultipleRoles = group.jobs.length > 1;

          return (
            <div key={`${group.company}-${index}`}>

              {/* Company Details */}
              <div className="mb-4">
                <h2 className="text-base font-bold">
                  {group.company}
                </h2>

                <p className="text-xs text-gray-500 mt-1">
                  {companyDuration}
                </p>

                <div className="flex flex-wrap items-center gap-x-1 gap-y-1 mt-1 text-xs text-gray-500">
                  {locations.join(", ")}

                  {locations.length > 0 && jobTypes.length > 0 && (
                    <span className="text-gray-400">|</span>
                  )}

                  {jobTypes.join(", ")}
                </div>
              </div>

              {/* Job Roles - Always Indented */}
              <div className="ml-3 flex flex-col">

                {group.jobs.map((job) => {
                  const { start, end } = getJobDates(job);
                  const duration = getDuration(start, end);

                  return (
                    <div
                      key={job.jobId}
                      className={`relative flex gap-4 ${
                        hasMultipleRoles ? "pb-8 last:pb-0" : ""
                      }`}
                    >

                      {/* Timeline - Only for multiple roles */}
                      {hasMultipleRoles && (
                        <>
                          <div className="absolute left-[5px] top-3 bottom-0 w-px bg-gray-300" />

                          <div className="relative z-10 w-3 h-3 shrink-0 rounded-full border-2 border-gray-500 bg-white" />
                        </>
                      )}

                      {/* Job Details */}
                      <div className="flex-1 min-w-0 -mt-1">

                        <h3 className="text-sm font-bold">
                          {job.jobTitle}
                        </h3>

                        <p className="text-xs text-gray-500 mt-2">
                          {job.jobHireDate}
                          {" · "}
                          {duration}
                        </p>
                        
                        {/* Responsibilities - Bullet Form */}
                        {job.jobResponsibility?.length > 0 && (
                        <ul className="mt-2 ml-8 list-disc space-y-1">
                            {job.jobResponsibility.map(
                            (responsibility, responsibilityIndex) => (
                                <li
                                key={responsibilityIndex}
                                className="text-xs text-gray-600 leading-relaxed pl-1"
                                >
                                {responsibility}
                                </li>
                            )
                            )}
                        </ul>
                        )}


                      </div>
                    </div>
                  );
                })}

              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
}
