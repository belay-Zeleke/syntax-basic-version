import {
  FaProjectDiagram,
  FaBuilding,
  FaHeadset,
  FaHandshake,
} from "react-icons/fa";

function Stats() {
  const stats = [
    {
      number: "50+",
      label: "Projects Delivered",
      icon: <FaProjectDiagram />,
    },
    {
      number: "10+",
      label: "Industries Served",
      icon: <FaBuilding />,
    },
    {
      number: "24/7",
      label: "Support Available",
      icon: <FaHeadset />,
    },
    {
      number: "100%",
      label: "Client Focus",
      icon: <FaHandshake />,
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container-custom">

        <div className="text-center mb-14">
          <span className="text-[#1C2A53] font-semibold">
            OUR IMPACT
          </span>

          <h2 className="text-4xl font-bold mt-3 text-[#1C2A53]">
            Delivering Results That Matter
          </h2>

          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            We help businesses transform operations, improve
            efficiency, and accelerate growth through technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item) => (
            <div
              key={item.label}
              className="
                bg-white
                rounded-2xl
                p-8
                text-center
                shadow-sm
                border
                hover:-translate-y-2
                hover:shadow-xl
                transition-all
                duration-300
              "
            >
              <div
                className="
                  w-16
                  h-16
                  mx-auto
                  rounded-2xl
                  bg-[#1C2A53]
                  text-white
                  flex
                  items-center
                  justify-center
                  text-2xl
                "
              >
                {item.icon}
              </div>

              <h3
                className="
                  text-5xl
                  font-bold
                  text-[#1C2A53]
                  mt-6
                "
              >
                {item.number}
              </h3>

              <p className="mt-3 text-slate-600 font-medium">
                {item.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;