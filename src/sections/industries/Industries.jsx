import { industries } from "../../data/industries";
import { FaArrowRight } from "react-icons/fa";

function Industries() {
  return (
    <section className="py-24 bg-white">
      <div className="container-custom">

        <div className="text-center max-w-3xl mx-auto">

          <span className="text-[#1C2A53] font-semibold">
            INDUSTRIES
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-[#1C2A53] mt-4">
            Industries We Empower
          </h2>

          <p className="mt-6 text-slate-600">
            We deliver industry-specific software solutions that help
            organizations streamline operations, improve efficiency,
            and accelerate growth.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <div
                key={industry.title}
                className="
                  bg-slate-50
                  border
                  border-slate-100
                  rounded-3xl
                  p-8
                  hover:-translate-y-3
                  hover:shadow-xl
                  transition-all
                  duration-300
                  group
                "
              >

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
                  <Icon />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-[#1C2A53]">
                  {industry.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-relaxed">
                  {industry.description}
                </p>

                

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Industries;