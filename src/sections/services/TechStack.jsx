import {
  FaReact,
  FaNodeJs,
  FaDocker,
  FaGitAlt,
  FaAws,
} from "react-icons/fa";

import {
  SiExpress,
  SiMysql,
  SiTailwindcss,
} from "react-icons/si";

function TechStack() {
  const technologies = [
    {
      name: "React",
      icon: <FaReact />,
    },
    {
      name: "Node.js",
      icon: <FaNodeJs />,
    },
    {
      name: "Express",
      icon: <SiExpress />,
    },
    {
      name: "MySQL",
      icon: <SiMysql />,
    },
    {
      name: "Tailwind CSS",
      icon: <SiTailwindcss />,
    },
    {
      name: "Docker",
      icon: <FaDocker />,
    },
    {
      name: "Git",
      icon: <FaGitAlt />,
    },
    {
      name: "AWS",
      icon: <FaAws />,
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container-custom">

        <div className="text-center max-w-3xl mx-auto">

          <span className="text-[#1C2A53] font-semibold">
            TECHNOLOGIES
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-[#1C2A53] mt-4">
            Modern Technology Stack
          </h2>

          <p className="mt-6 text-slate-600">
            We leverage modern technologies and industry best
            practices to build scalable, secure and reliable
            software solutions.
          </p>

        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">

          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="
                bg-white
                rounded-2xl
                p-6
                border
                border-slate-100
                shadow-sm
                hover:-translate-y-2
                hover:shadow-xl
                transition-all
                duration-300
                text-center
              "
            >

              <div
                className="
                  w-14
                  h-14
                  mx-auto
                  rounded-xl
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
                {tech.icon}
              </div>

              <h3 className="mt-4 font-semibold text-slate-800">
                {tech.name}
              </h3>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default TechStack;