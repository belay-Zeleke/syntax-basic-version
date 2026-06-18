import {
  FaLightbulb,
  FaAward,
  FaHandshake,
  FaComments,
} from "react-icons/fa";

function CoreValues() {
  const values = [
    {
      icon: <FaLightbulb />,
      title: "Innovation",
      description:
        "We continuously explore modern technologies and creative solutions that help businesses stay ahead.",
    },
    {
      icon: <FaAward />,
      title: "Quality",
      description:
        "We are committed to delivering reliable, scalable and maintainable software products.",
    },
    {
      icon: <FaComments />,
      title: "Transparency",
      description:
        "Open communication, honest feedback and clear project visibility at every stage.",
    },
    {
      icon: <FaHandshake />,
      title: "Partnership",
      description:
        "We focus on building long-term relationships and becoming a trusted technology partner.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container-custom">

        <div className="text-center max-w-3xl mx-auto">

          <span className="text-[#1C2A53] font-semibold">
            OUR VALUES
          </span>

          <h2
            className="
              text-4xl
              md:text-5xl
              font-bold
              text-[#1C2A53]
              mt-4
            "
          >
            The Principles That Guide Us
          </h2>

          <p className="mt-6 text-slate-600">
            Our values shape how we work, collaborate and deliver
            impactful software solutions for every client.
          </p>

        </div>

        <div
          className="
            grid
            md:grid-cols-2
            lg:grid-cols-4
            gap-8
            mt-16
          "
        >

          {values.map((value, index) => (
            <div
              key={value.title}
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
              "
            >

              <span
                className="
                  absolute
                  top-5
                  right-5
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
                {value.icon}
              </div>

              <h3
                className="
                  mt-6
                  text-2xl
                  font-bold
                  text-[#1C2A53]
                "
              >
                {value.title}
              </h3>

              <p className="mt-4 text-slate-600 leading-relaxed">
                {value.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default CoreValues;