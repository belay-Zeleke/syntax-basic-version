import {
  FaSearch,
  FaClipboardList,
  FaPencilRuler,
  FaCode,
  FaBug,
  FaRocket,
} from "react-icons/fa";

function Process() {
  const steps = [
    {
      icon: <FaSearch />,
      title: "Discovery",
      description:
        "Understanding business goals, requirements and project scope.",
    },
    {
      icon: <FaClipboardList />,
      title: "Planning",
      description:
        "Creating a roadmap, architecture and delivery strategy.",
    },
    {
      icon: <FaPencilRuler />,
      title: "Design",
      description:
        "Crafting intuitive user experiences and modern interfaces.",
    },
    {
      icon: <FaCode />,
      title: "Development",
      description:
        "Building secure, scalable and high-performance solutions.",
    },
    {
      icon: <FaBug />,
      title: "Testing",
      description:
        "Ensuring quality, security and reliability before launch.",
    },
    {
      icon: <FaRocket />,
      title: "Deployment",
      description:
        "Launching the solution and providing ongoing support.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container-custom">

        <div className="text-center max-w-3xl mx-auto">

          <span className="text-[#1C2A53] font-semibold">
            OUR PROCESS
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-[#1C2A53] mt-4">
            From Idea To Deployment
          </h2>

          <p className="mt-6 text-slate-600">
            Our proven development process ensures every project is
            delivered efficiently, transparently and with high quality.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {steps.map((step, index) => (
            <div
              key={step.title}
              className="
                relative
                bg-slate-50
                rounded-3xl
                p-8
                border
                border-slate-100
                hover:-translate-y-2
                hover:shadow-xl
                transition-all
                duration-300
                group
              "
            >

              <span
                className="
                  absolute
                  top-6
                  right-6
                  text-5xl
                  font-bold
                  text-slate-100
                "
              >
                0{index + 1}
              </span>

              <div
                className="
                  w-16
                  h-16
                  rounded-2xl
                  bg-gradient-to-br
                  from-[#1C2A53]
                  to-[#243B7A]
                  text-white
                  flex
                  items-center
                  justify-center
                  text-2xl
                "
              >
                {step.icon}
              </div>

              <h3 className="mt-6 text-2xl font-bold text-[#1C2A53]">
                {step.title}
              </h3>

              <p className="mt-4 text-slate-600 leading-relaxed">
                {step.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Process;