
import { certificationList } from "../constants/PersonalData";
import { ExternalLink, Award } from "lucide-react";

export default function Certification() {
  return (
    <section className="w-full">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-3 mt-3">
        <h1 className="font-bold">
          [03] &nbsp; certifications
        </h1>
      </div>

      {/* Certification Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {certificationList.map((cert) => (
          <a
            key={cert.certId}
            href={cert.certLink}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group
              flex items-start gap-3
              p-4
              rounded-lg
              border border-gray-300/50
              bg-gray-100/30
              backdrop-blur-sm
              transition-all duration-300
              hover:bg-gray-200/50
              hover:border-gray-400
              hover:shadow-md
              hover:-translate-y-1
              cursor-pointer
            "
          >
            {/* Certification Icon */}
            <div className="shrink-0 p-2 rounded-md bg-gray-200/60">
              <img src={cert.certImage} alt={cert.certName} className="w-6 h-6" />
            </div>

            {/* Certification Details */}
            <div className="flex-1 min-w-0">
              <h2 className="text-sm font-semibold leading-snug">
                {cert.certName}
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                {cert.certIssuer}
              </p>

              <p className="text-xs text-gray-400 mt-2">
                {cert.certDate}
              </p>
            </div>

            {/* External Link Icon */}
            <ExternalLink
              size={15}
              className="
                shrink-0
                text-gray-400
                transition-transform duration-300
                group-hover:text-gray-700
                group-hover:translate-x-1
                group-hover:-translate-y-1
              "
            />
          </a>
        ))}
      </div>
    </section>
  );
}
