function WhyChoose() {
  const reasons = [
    {
      title: "Experienced Team",
      description:
        "Skilled developers, designers, and engineers delivering reliable software solutions.",
    },
    {
      title: "Business-Focused",
      description:
        "We build solutions that solve real business problems and improve efficiency.",
    },
    {
      title: "Scalable Technology",
      description:
        "Modern architectures designed to grow with your business.",
    },
    {
      title: "Ongoing Support",
      description:
        "Long-term maintenance, updates, and technical support after launch.",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container-custom">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-[#1C2A53]">
            Why Choose Syntax
          </h2>

          <p className="mt-4 text-slate-500">
            We combine technology expertise with business understanding.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mt-16">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="bg-white p-8 rounded-2xl shadow-sm"
            >
              <h3 className="text-xl font-semibold text-[#1C2A53]">
                {reason.title}
              </h3>

              <p className="mt-4 text-slate-600">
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