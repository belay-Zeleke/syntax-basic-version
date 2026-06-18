import {
  FaReact,
  FaNodeJs,
  FaAws,
  FaDocker,
} from "react-icons/fa";

import {
  SiMysql,
  SiExpress,
  SiTailwindcss,
  SiJavascript,
} from "react-icons/si";

function Technology() {
  const tech = [
    {
      name: "React",
      icon: <FaReact size={34} />,
    },
    {
      name: "Node.js",
      icon: <FaNodeJs size={34} />,
    },
    {
      name: "Express",
      icon: <SiExpress size={34} />,
    },
    {
      name: "MySQL",
      icon: <SiMysql size={34} />,
    },
    {
      name: "Tailwind CSS",
      icon: <SiTailwindcss size={34} />,
    },
    {
      name: "JavaScript",
      icon: <SiJavascript size={34} />,
    },
    {
      name: "AWS",
      icon: <FaAws size={34} />,
    },
    {
      name: "Docker",
      icon: <FaDocker size={34} />,
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container-custom">

        <div className="text-center max-w-3xl mx-auto">

          <span className="text-[#1C2A53] font-semibold">
            TECHNOLOGIES
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-[#1C2A53]">
            Modern Technology Stack
          </h2>

          <p className="mt-6 text-slate-600">
            We use modern frameworks, cloud platforms and
            development tools to build secure, scalable and
            high-performance software solutions.
          </p>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">

          {tech.map((item) => (
            <div
              key={item.name}
              className="
                bg-white
                rounded-3xl
                p-8
                border
                border-slate-100
                shadow-sm
                text-center
                hover:-translate-y-3
                hover:shadow-2xl
                transition-all
                duration-300
                group
              "
            >

              <div
                className="
                  w-16
                  h-16
                  mx-auto
                  rounded-2xl
                  bg-gradient-to-br
                  from-[#1C2A53]
                  to-[#243B7A]
                  text-white
                  flex
                  items-center
                  justify-center
                  group-hover:scale-110
                  transition
                "
              >
                {item.icon}
              </div>

              <h3 className="mt-5 font-semibold text-slate-800">
                {item.name}
              </h3>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Technology;