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
      icon: <FaReact size={50} />,
    },
    {
      name: "Node.js",
      icon: <FaNodeJs size={50} />,
    },
    {
      name: "Express",
      icon: <SiExpress size={50} />,
    },
    {
      name: "MySQL",
      icon: <SiMysql size={50} />,
    },
    {
      name: "Tailwind",
      icon: <SiTailwindcss size={50} />,
    },
    {
      name: "JavaScript",
      icon: <SiJavascript size={50} />,
    },
    {
      name: "AWS",
      icon: <FaAws size={50} />,
    },
    {
      name: "Docker",
      icon: <FaDocker size={50} />,
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container-custom">

        <div className="text-center">
          <span className="text-[#1C2A53] font-semibold uppercase">
            Technology Stack
          </span>

          <h2 className="text-4xl font-bold mt-4 text-[#1C2A53]">
            Technologies We Use
          </h2>

          <p className="mt-4 text-slate-600">
            Modern technologies for scalable software solutions.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">

          {tech.map((item) => (
            <div
              key={item.name}
              className="
                bg-white
                border
                rounded-2xl
                p-8
                text-center
                shadow-sm
                hover:shadow-xl
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >
              <div className="flex justify-center text-[#1C2A53]">
                {item.icon}
              </div>

              <h3 className="mt-4 font-semibold">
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