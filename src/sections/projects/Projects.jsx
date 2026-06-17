import { projects } from "../../data/projects";

function Projects() {
  return (
    <section className="py-24">

      <div className="container-custom">

        <div className="text-center">

          <h2 className="text-4xl font-bold text-[#1C2A53]">
            Featured Projects
          </h2>

          <p className="mt-4 text-slate-500">
            Some of the businesses we've helped transform digitally.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-16">

          {projects.map((project) => (
            <div
              key={project.title}
              className="
                border
                rounded-2xl
                overflow-hidden
                hover:shadow-lg
                transition
              "
            >
              <div className="h-56 bg-slate-100"></div>

              <div className="p-6">

                <span
                  className="
                    text-sm
                    text-[#1C2A53]
                    font-medium
                  "
                >
                  {project.category}
                </span>

                <h3
                  className="
                    mt-2
                    text-xl
                    font-semibold
                  "
                >
                  {project.title}
                </h3>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;