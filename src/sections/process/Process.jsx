function Process() {
  const steps = [
    "Discovery",
    "Planning",
    "Design",
    "Development",
    "Testing",
    "Deployment",
  ];

  return (
    <section className="py-24">
      <div className="container-custom">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-[#1C2A53]">
            Our Development Process
          </h2>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6 mt-16">

          {steps.map((step, index) => (
            <div
              key={step}
              className="
                border
                rounded-xl
                p-6
                text-center
              "
            >
              <div
                className="
                  w-12
                  h-12
                  rounded-full
                  bg-[#1C2A53]
                  text-white
                  flex
                  items-center
                  justify-center
                  mx-auto
                "
              >
                {index + 1}
              </div>

              <h3 className="mt-4 font-semibold">
                {step}
              </h3>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Process;