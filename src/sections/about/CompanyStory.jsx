import {
  FaBullseye,
  FaLightbulb,
  FaRocket,
  FaUsers,
} from "react-icons/fa";

function CompanyStory() {
  const values = [
    {
      icon: <FaBullseye />,
      title: "Mission Driven",
    },
    {
      icon: <FaLightbulb />,
      title: "Innovation Focused",
    },
    {
      icon: <FaRocket />,
      title: "Growth Oriented",
    },
    {
      icon: <FaUsers />,
      title: "Client Centered",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container-custom">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div>

            <span className="text-[#1C2A53] font-semibold">
              ABOUT SYNTAX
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
              Building Technology That Drives Business Growth
            </h2>

            <p className="mt-6 text-slate-600 leading-relaxed">
              Syntax Software Solutions was founded with a simple
              vision: help businesses leverage technology to work
              smarter, grow faster and stay competitive in a
              rapidly evolving digital world.
            </p>

            <p className="mt-6 text-slate-600 leading-relaxed">
              We partner with organizations across healthcare,
              education, architecture, trading, security and
              e-commerce to design and develop software solutions
              that solve real business challenges.
            </p>

            <p className="mt-6 text-slate-600 leading-relaxed">
              From custom software development to business
              automation and cloud solutions, our goal is to
              create technology that delivers measurable value.
            </p>

          </div>

          {/* Right Side */}
          <div
            className="
              bg-white
              rounded-3xl
              p-10
              shadow-xl
              border
              border-slate-100
            "
          >

            <h3 className="text-2xl font-bold text-[#1C2A53]">
              What We Stand For
            </h3>

            <div className="grid sm:grid-cols-2 gap-6 mt-8">

              {values.map((item) => (
                <div
                  key={item.title}
                  className="
                    bg-slate-50
                    rounded-2xl
                    p-6
                    text-center
                    hover:shadow-md
                    transition
                  "
                >

                  <div
                    className="
                      w-14
                      h-14
                      mx-auto
                      rounded-2xl
                      bg-gradient-to-br
                      from-[#1C2A53]
                      to-[#243B7A]
                      text-white
                      flex
                      items-center
                      justify-center
                      text-xl
                    "
                  >
                    {item.icon}
                  </div>

                  <h4 className="mt-4 font-semibold text-[#1C2A53]">
                    {item.title}
                  </h4>

                </div>
              ))}

            </div>

            <div
              className="
                mt-10
                p-6
                rounded-2xl
                bg-gradient-to-br
                from-[#1C2A53]
                to-[#243B7A]
                text-white
              "
            >

              <h4 className="text-xl font-semibold">
                Our Vision
              </h4>

              <p className="mt-3 text-slate-200">
                To become a trusted technology partner for
                businesses across Ethiopia and Africa by
                delivering innovative, scalable and impactful
                digital solutions.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default CompanyStory;