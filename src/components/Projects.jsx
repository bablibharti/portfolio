import { projects } from "../data/projects";

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 bg-slate-900">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-10">Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-slate-950 p-6 rounded-xl border border-slate-800 hover:border-sky-500 transition"
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-semibold text-white">
                  {project.title}
                </h3>
                <span className="text-xs text-sky-400 border border-sky-400/30 px-2 py-1 rounded">
                  Deployed
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-400 mb-4 leading-relaxed">
                {project.description}
              </p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-1 text-xs bg-slate-800 text-gray-300 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm font-medium bg-sky-500 text-black rounded-lg hover:bg-sky-400 transition"
                >
                  Live Demo
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  className="px-4 py-2 text-sm font-medium border border-slate-700 text-gray-300 rounded-lg hover:border-sky-400 hover:text-sky-400 transition"
                >
                  GitHub
                </a>
              </div>

              {/* Footer */}
              <p className="mt-4 text-xs text-gray-500">
                Deployed on {project.deployedOn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
