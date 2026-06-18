import { projects } from "../../data/projects";
import { FaArrowRight } from "react-icons/fa";

function Projects() {
  return (
    <section className="py-24 bg-white">
      <div className="container-custom">

        <div className="text-center max-w-3xl mx-auto">

          <span className="text-[#1C2A53] font-semibold">
            OUR PORTFOLIO
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-[#1C2A53] mt-4">
            Featured Projects
          </h2>

          <p className="mt-6 text-slate-600">
            Real-world software solutions built for businesses across
            healthcare, education, trading, architecture and e-commerce.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-16">

          {projects.map((project) => (
            <div
              key={project.title}
              className="
                bg-white
                border
                border-slate-200
                rounded-3xl
                overflow-hidden
                shadow-sm
                hover:shadow-2xl
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >

              <div
                className="
                  h-56
                  bg-gradient-to-br
                  from-[#1C2A53]
                  to-[#243B7A]
                  flex
                  items-center
                  justify-center
                  text-white
                  text-3xl
                  font-bold
                "
              >
                {project.title.split(" ")[0].toUpperCase()}
              </div>

              <div className="p-8">

                <span
                  className="
                    inline-block
                    px-3
                    py-1
                    rounded-full
                    bg-blue-50
                    text-[#1C2A53]
                    text-sm
                    font-medium
                  "
                >
                  {project.category}
                </span>

                <h3
                  className="
                    mt-4
                    text-2xl
                    font-bold
                    text-[#1C2A53]
                  "
                >
                  {project.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-relaxed">
                  Custom software solution developed to streamline
                  operations, improve efficiency and support business growth.
                </p>

                <div className="flex flex-wrap gap-2 mt-6">

                  <span className="px-3 py-1 bg-slate-100 rounded-full text-sm">
                    React
                  </span>

                  <span className="px-3 py-1 bg-slate-100 rounded-full text-sm">
                    Node.js
                  </span>

                  <span className="px-3 py-1 bg-slate-100 rounded-full text-sm">
                    MySQL
                  </span>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;