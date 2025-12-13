import React, { useState } from "react";
import resumeData from "../data/resume.json";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const projects = resumeData.projects;

  // Filter projects based on tags
  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter(
          (project) => project.tags && project.tags.includes(activeFilter)
        );

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="section-title">نمونه کارها</h2>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            { key: "all", label: "همه" },
            { key: "wordpress", label: "وردپرس" },
            { key: "laravel", label: "لاراول" },
            { key: "react", label: "ری‌اکت" },
            { key: "plugin", label: "پلاگین" },
            { key: "php", label: "PHP" },
          ].map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter.key
                  ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => {
            // Try to load image, fallback to placeholder
            let imageSrc = `https://picsum.photos/seed/${project.name}${index}/400/200.jpg`;

            if (project.image) {
              // Try different image extensions
              const imageExtensions = ["jpg", "jpeg", "png", "webp", "gif"];
              const imageNameWithoutExt = project.image.replace(
                /\.[^/.]+$/,
                ""
              );

              let imageFound = false;
              for (const ext of imageExtensions) {
                try {
                  imageSrc = require(`../assets/images/projects/${imageNameWithoutExt}.${ext}`);
                  imageFound = true;
                  break;
                } catch (err) {
                  // Try next extension
                }
              }

              if (!imageFound) {
                console.log(
                  `Image not found for ${project.name}, using placeholder`
                );
              }
            }

            return (
              <div key={index} className="project-card card">
                <div className="mb-4">
                  <img
                    src={imageSrc}
                    alt={project.name}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <div className="project-content">
                  <h3 className="text-xl font-bold mb-2 text-gray-800">
                    {project.name}
                  </h3>
                  {project.client && (
                    <p className="text-sm text-purple-600 mb-2">
                      <span className="font-medium">کارفرما:</span>{" "}
                      {project.client}
                    </p>
                  )}
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <div className="flex flex-wrap gap-2">
                      {project.tags &&
                        project.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="skill-tag text-xs capitalize"
                          >
                            {tag}
                          </span>
                        ))}
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-600 hover:text-purple-800 transition-colors"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/MSallehi"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            مشاهده پروژه‌های بیشتر در GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
