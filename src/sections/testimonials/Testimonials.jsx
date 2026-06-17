function Testimonials() {
  const testimonials = [
    {
      name: "Healthcare Client",
      company: "Saron Orthopedic Center",
      text: "Syntax delivered a professional solution that improved our operations and patient management.",
    },
    {
      name: "Education Client",
      company: "Mela Exam",
      text: "The platform helped us scale our examination process efficiently and reliably.",
    },
    {
      name: "Business Client",
      company: "VanguardX Import & Export",
      text: "Excellent communication, quality development, and strong technical expertise.",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container-custom">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-[#1C2A53]">
            What Our Clients Say
          </h2>

          <p className="mt-4 text-slate-500">
            Trusted by businesses across multiple industries.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-16">
          {testimonials.map((item) => (
            <div
              key={item.company}
              className="bg-white p-8 rounded-2xl shadow-sm"
            >
              <p className="text-slate-600">
                "{item.text}"
              </p>

              <div className="mt-6">
                <h4 className="font-semibold">
                  {item.name}
                </h4>

                <p className="text-sm text-slate-500">
                  {item.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;