import {
  FaUsers,
  FaBriefcase,
  FaRocket,
  FaHeadset,
} from "react-icons/fa";

function WhyChoose() {
  const reasons = [
    {
      icon: <FaUsers />,
      title: "Experienced Team",
      description:
        "A dedicated team of developers, designers and engineers with experience delivering modern software solutions.",
    },
    {
      icon: <FaBriefcase />,
      title: "Business-Focused Approach",
      description:
        "We understand business challenges and build technology that creates measurable impact.",
    },
    {
      icon: <FaRocket />,
      title: "Scalable Technology",
      description:
        "Future-ready architectures designed to support growth, performance and long-term success.",
    },
    {
      icon: <FaHeadset />,
      title: "Ongoing Support",
      description:
        "Continuous maintenance, monitoring and technical support after deployment.",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container-custom">

        <div className="text-center max-w-3xl mx-auto">

          <span className="text-[#1C2A53] font-semibold">
            WHY CHOOSE US
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-[#1C2A53] mt-4">
            Why Businesses Choose Syntax
          </h2>

          <p className="mt-6 text-slate-600">
            We combine technical expertise, strategic thinking and
            business understanding to deliver software solutions
            that drive real results.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-16">

          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="
                bg-white
                rounded-3xl
                p-8
                border
                border-slate-100
                shadow-sm
                hover:-translate-y-2
                hover:shadow-xl
                transition-all
                duration-300
                group
              "
            >

              <div className="flex items-start justify-between">

                <div
                  className="
                    w-14
                    h-14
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
                  {reason.icon}
                </div>

                <span
                  className="
                    text-5xl
                    font-bold
                    text-slate-100
                    group-hover:text-slate-200
                    transition
                  "
                >
                  0{index + 1}
                </span>

              </div>

              <h3 className="mt-6 text-2xl font-bold text-[#1C2A53]">
                {reason.title}
              </h3>

              <p className="mt-4 text-slate-600 leading-relaxed">
                {reason.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyChoose;
