import { useEffect, useState } from "react";
import { Star, Code2, ExternalLink } from "lucide-react";

export default function Projects() {
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRepositories = async () => {
      try {
        setLoading(true);
        setError("");

        let page = 1;
        let allRepositories = [];

        while (true) {
          const response = await fetch(
            `https://api.github.com/users/isaoai/repos?type=owner&sort=updated&direction=desc&per_page=100&page=${page}`,
          );

          if (!response.ok) {
            throw new Error(
              response.status === 403
                ? "GitHub API rate limit reached. Please try again later."
                : "Unable to load GitHub repositories.",
            );
          }

          const data = await response.json();

          allRepositories = [...allRepositories, ...data];

          if (data.length < 100) break;

          page++;
        }

        setRepositories(allRepositories);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRepositories();
  }, []);

  return (
    <section className="w-full">
      {/* Section Heading */}
      <div className="flex items-center justify-between mb-4 mt-3">
        <h1 className="font-bold">[03] &nbsp; Projects</h1>

        <a
          href="https://github.com/isaoai"
          target="_blank"
          rel="noopener noreferrer"
          className="
            flex items-center gap-2
            text-xs text-gray-500 dark:text-gray-400
            hover:text-black dark:hover:text-white
            transition-colors
          "
        >
          View GitHub
          <ExternalLink size={12} />
        </a>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="py-8 text-center text-sm text-gray-500">
          Loading repositories...
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="py-6 text-center text-sm text-red-500">{error}</div>
      )}

      {/* Empty State */}
      {!loading && !error && repositories.length === 0 && (
        <div className="py-8 text-center text-sm text-gray-500">
          No public repositories found.
        </div>
      )}

      {/* Repository List */}
      {!loading && !error && repositories.length > 0 && (
        <div className="flex flex-col gap-3">
          {repositories.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group block w-full
                border border-gray-300 dark:border-gray-700
                rounded-lg p-4
                bg-white dark:bg-[#111111]
                hover:border-gray-500 dark:hover:border-gray-400
                hover:bg-gray-50 dark:hover:bg-[#191919]
                hover:-translate-y-0.5
                hover:shadow-md
                transition-all duration-200
                cursor-pointer
              "
            >
              {/* Repository Name */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <h2
                    className="
                      font-semibold text-sm
                      text-blue-700 dark:text-blue-400
                      group-hover:underline
                      break-all
                    "
                  >
                    {repo.name}
                  </h2>
                </div>

                <ExternalLink
                  size={15}
                  className="
                    shrink-0 text-gray-400
                    opacity-0 group-hover:opacity-100
                    transition-opacity
                  "
                />
              </div>

              {/* Repository Description */}
              <p
                className="
                mt-2 text-sm
                text-gray-600 dark:text-gray-400
                leading-relaxed
              "
              >
                {repo.description || "No description provided."}
              </p>

              {/* Repository Metadata */}
              <div
                className="
                flex flex-wrap items-center gap-x-5 gap-y-2
                mt-4 text-xs
                text-gray-500 dark:text-gray-400
              "
              >
                {repo.language && (
                  <span className="flex items-center gap-1.5">
                    <Code2 size={14} />
                    {repo.language}
                  </span>
                )}

                <span className="flex items-center gap-1.5">
                  <Star size={14} />
                  {repo.stargazers_count}
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
