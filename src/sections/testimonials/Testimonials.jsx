import { FaQuoteLeft, FaStar } from "react-icons/fa";

function Testimonials() {
  const testimonials = [
    {
      name: "D.r Saron zeleke ",
      company: "Saron Orthopedic Center",
      text:
        "Syntax delivered a professional solution that significantly improved our operations and patient management workflow.",
    },
    {
      name: "Mr. Abebe Tadesse",
      company: "Mela Exam",
      text:
        "The platform helped us scale our examination process efficiently while maintaining reliability and performance.",
    },
    {
      name: "Ms. miki chala",
      company: "VanguardX Import & Export",
      text:
        "Excellent communication, strong technical expertise and a commitment to delivering quality results.",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container-custom">

        <div className="text-center max-w-3xl mx-auto">

          <span className="text-[#1C2A53] font-semibold">
            TESTIMONIALS
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-[#1C2A53] mt-4">
            What Our Clients Say
          </h2>

          <p className="mt-6 text-slate-600">
            Trusted by organizations across healthcare, education,
            trading, architecture and technology sectors.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-16">

          {testimonials.map((item) => (
            <div
              key={item.company}
              className="
                bg-white
                rounded-3xl
                p-8
                shadow-sm
                border
                border-slate-100
                hover:-translate-y-2
                hover:shadow-xl
                transition-all
                duration-300
              "
            >

              <FaQuoteLeft
                className="
                  text-[#1C2A53]
                  text-3xl
                  opacity-20
                "
              />

              <div className="flex gap-1 mt-4 text-yellow-400">

                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />

              </div>

              <p className="mt-6 text-slate-600 leading-relaxed">
                {item.text}
              </p>

              <div className="flex items-center gap-4 mt-8">

                <div
                  className="
                    w-14
                    h-14
                    rounded-full
                    bg-gradient-to-br
                    from-[#1C2A53]
                    to-[#243B7A]
                    text-white
                    flex
                    items-center
                    justify-center
                    font-bold
                  "
                >
                  {item.name.charAt(4).toUpperCase()}
                </div>

                <div>

                  <h4 className="font-semibold text-slate-800">
                    {item.name}
                  </h4>

                  <p className="text-sm text-slate-500">
                    {item.company}
                  </p>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;