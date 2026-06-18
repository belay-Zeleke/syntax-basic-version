import MainLayout from "../../components/layout/MainLayout";

const projects = [
  {
    title: "Saron Orthopedic Center",
    category: "Healthcare",
    image:
      "https://syntaxsoftwaresolution.com/images/projects/saron%20orthopedic/home.png",
    technologies: ["React", "Node.js", "MySQL"],
  },
  {
    title: "Godu General Trading",
    category: "Trading",
    image:
      "https://syntaxsoftwaresolution.com/images/projects/godu%20general%20trading/home%20page.png",
    technologies: ["React", "Express", "MySQL"],
  },
  {
    title: "VanguardX Import & Export",
    category: "Import & Export",
    image:
      "https://syntaxsoftwaresolution.com/images/projects/vangard/home.png",
    technologies: ["React", "Node.js", "MySQL"],
  },
  {
    title: "Zeban Security Services",
    category: "Security",
    image:
      "https://syntaxsoftwaresolution.com/images/projects/zeban%20security/home%20page%20(1).png",
    technologies: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "Dubai Furniture ET",
    category: "E-Commerce",
    image:
      "https://syntaxsoftwaresolution.com/images/projects/dubai%20furniture/home%20(1).png",
    technologies: ["React", "Express", "Stripe"],
  },
  {
    title: "Mela Exam",
    category: "EdTech",
    image:
      "https://syntaxsoftwaresolution.com/images/projects/mela%20exam/home.png",
    technologies: ["React", "Node.js", "MySQL"],
  },
  {
    title: "DUX Architects",
    category: "Architecture",
    image:
      "https://syntaxsoftwaresolution.com/images/projects/dux%20architects/arc-architecture.png",
    technologies: ["React", "Laravel", "MySQL"],
  },
  {
    title: "Kidest Shiro Cafe",
    category: "Restaurant",
    image:
      "https://syntaxsoftwaresolution.com/images/projects/resturant%20manegement/waiters%20screen%20(1).png",
    technologies: ["React", "Node.js", "Firebase"],
  },
];

function Projects() {
  return (
    <MainLayout>
      <section className="py-24 bg-slate-50">

        <div className="container-custom">

          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">

            <span
              className="
                text-[#1C2A53]
                font-semibold
                uppercase
                tracking-wider
              "
            >
              Our Projects
            </span>

            <h1
              className="
                text-4xl
                lg:text-5xl
                font-bold
                mt-4
                text-[#1C2A53]
              "
            >
              Digital Solutions Across Industries
            </h1>

            <p className="mt-6 text-slate-600">
              We partner with organizations across healthcare,
              education, engineering, architecture, trading,
              security and e-commerce.
            </p>

          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-8 mt-16 mb-20">

            <div
              className="
                bg-white
                rounded-3xl
                p-8
                text-center
                shadow-sm
              "
            >
              <h3 className="text-4xl font-bold text-[#1C2A53]">
                50+
              </h3>

              <p className="text-slate-600 mt-2">
                Projects Delivered
              </p>
            </div>

            <div
              className="
                bg-white
                rounded-3xl
                p-8
                text-center
                shadow-sm
              "
            >
              <h3 className="text-4xl font-bold text-[#1C2A53]">
                10+
              </h3>

              <p className="text-slate-600 mt-2">
                Industries Served
              </p>
            </div>

            <div
              className="
                bg-white
                rounded-3xl
                p-8
                text-center
                shadow-sm
              "
            >
              <h3 className="text-4xl font-bold text-[#1C2A53]">
                100%
              </h3>

              <p className="text-slate-600 mt-2">
                Client Focus
              </p>
            </div>

          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {projects.map((project) => (
              <div
                key={project.title}
                className="
                  bg-white
                  rounded-3xl
                  overflow-hidden
                  shadow-sm
                  hover:shadow-2xl
                  hover:-translate-y-2
                  transition-all
                  duration-300
                "
              >

                <div className="overflow-hidden">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="
                      w-full
                      h-56
                      object-cover
                      hover:scale-110
                      transition-transform
                      duration-500
                    "
                  />

                </div>

                <div className="p-8">

                  <span
                    className="
                      inline-block
                      text-sm
                      font-medium
                      text-[#1C2A53]
                      bg-blue-50
                      px-3
                      py-1
                      rounded-full
                    "
                  >
                    {project.category}
                  </span>

                  <h3 className="text-2xl font-bold mt-4 text-[#1C2A53]">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-slate-600 leading-relaxed">
                    Custom digital solution designed to improve
                    business operations, customer experience
                    and organizational efficiency.
                  </p>

                  <div className="flex flex-wrap gap-2 mt-5">

                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="
                          px-3
                          py-1
                          bg-slate-100
                          rounded-full
                          text-xs
                          font-medium
                        "
                      >
                        {tech}
                      </span>
                    ))}

                  </div>

                  

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>
    </MainLayout>
  );
}

export default Projects;