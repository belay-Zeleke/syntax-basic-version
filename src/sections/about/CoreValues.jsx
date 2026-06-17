function CoreValues() {
  const values = [
    {
      title: "Innovation",
      description:
        "Continuously exploring modern technologies."
    },
    {
      title: "Quality",
      description:
        "Delivering reliable and maintainable software."
    },
    {
      title: "Transparency",
      description:
        "Clear communication throughout every project."
    },
    {
      title: "Partnership",
      description:
        "Building long-term relationships with clients."
    }
  ];

  return (
    <section className="py-24">

      <div className="container-custom">

        <div className="text-center">

          <h2
            className="
              text-4xl
              font-bold
              text-[#1C2A53]
            "
          >
            Our Core Values
          </h2>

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

          {values.map((value) => (
            <div
              key={value.title}
              className="
                border
                rounded-2xl
                p-8
              "
            >
              <h3
                className="
                  text-xl
                  font-semibold
                  text-[#1C2A53]
                "
              >
                {value.title}
              </h3>

              <p className="mt-4 text-slate-600">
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