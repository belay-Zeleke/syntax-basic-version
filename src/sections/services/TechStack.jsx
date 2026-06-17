function TechStack() {
  const technologies = [
    "React",
    "Node.js",
    "Express",
    "MySQL",
    "Tailwind CSS",
    "Docker",
    "Git",
    "AWS",
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container-custom">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-[#1C2A53]">
            Technology Stack
          </h2>
        </div>

        <div className="flex flex-wrap gap-4 justify-center mt-12">

          {technologies.map((tech) => (
            <div
              key={tech}
              className="
                px-6
                py-3
                bg-white
                rounded-full
                shadow-sm
              "
            >
              {tech}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default TechStack;