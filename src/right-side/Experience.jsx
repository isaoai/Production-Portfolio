import { workExperience } from "../constants/PersonalData";

export default function Experience() {
    return (
        <section className="w-full">

            {/* Section Header */}
            <div className="flex items-center justify-between mb-3 mt-3">
                <h1 className="font-bold">
                    [02] &nbsp; experience
                </h1>

                <a href="/experience" className="text-sm hover:underline">
                    VIEW DETAILS →
                </a>
            </div>

            {/* Experience List */}
            <div className="w-full">

                {workExperience.map((job) => (
                    <div
                        key={job.jobId}
                        className="grid grid-cols-3 items-center py-5 border-t border-gray-300 gap-2"
                    >

                        {/* Left - Year */}
                        <div className="text-sm text-gray-500">
                            {
                            job.jobHireDate.includes("Present")
                                ? `${job.jobHireDate.match(/\d{4}/)?.[0]} - Present`
                                : job.jobHireDate.match(/\d{4}/)?.[0]
                            }
                        </div>

                        {/* Center - Job Title */}
                        <div className="text-sm font-medium">
                            <p className="text-xs text-gray-500 font-normal">
                                {job.jobTitle}
                            </p>
                        </div>

                        {/* Right - Company */}
                        <div className="text-sm text-right">
                            {job.jobCompany}
                        </div>

                    </div>
                ))}

                <div className="border-t border-gray-300" />

            </div>

        </section>
    );
}