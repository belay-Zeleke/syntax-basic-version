import MainLayout from "../../components/layout/MainLayout";

const projects = [
  {
    title: "Saron Orthopedic Center",
    category: "Healthcare",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d",
  },
  {
    title: "Godu General Trading",
    category: "Trading",
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4",
  },
  {
    title: "VanguardX Import & Export",
    category: "Import & Export",
    image:
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3",
  },
  {
    title: "Zeban Security Services",
    category: "Security",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
  },
  {
    title: "Dubai Furniture ET",
    category: "E-Commerce",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
  },
  {
    title: "Mela Exam",
    category: "EdTech",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
  },
  {
    title: "DUX Architects",
    category: "Architecture",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2",
  },
  {
    title: "Kidest Shiro Cafe",
    category: "Restaurant",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
  },
];

function Projects() {
  return (
    <MainLayout>
      <section className="py-24 bg-slate-50">
        <div className="container-custom">

          <div className="text-center max-w-3xl mx-auto">
            <span className="text-[#1C2A53] font-semibold uppercase tracking-wider">
              Our Projects
            </span>

            <h1 className="text-4xl lg:text-5xl font-bold mt-4 text-[#1C2A53]">
              Digital Solutions Across Industries
            </h1>

            <p className="mt-6 text-slate-600">
              We partner with organizations across healthcare,
              education, engineering, architecture, trading,
              security and e-commerce.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

            {projects.map((project) => (
              <div
                key={project.title}
                className="
                  bg-white
                  rounded-2xl
                  overflow-hidden
                  shadow-sm
                  hover:shadow-2xl
                  hover:-translate-y-2
                  transition-all
                  duration-300
                "
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="
                    w-full
                    h-56
                    object-cover
                  "
                />

                <div className="p-6">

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

                  <h3 className="text-xl font-semibold mt-4">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-slate-600">
                    Custom digital solution designed to improve
                    business operations, customer experience,
                    and organizational efficiency.
                  </p>

                  <button
                    className="
                      mt-5
                      text-[#1C2A53]
                      font-semibold
                      hover:underline
                    "
                  >
                    View Case Study →
                  </button>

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