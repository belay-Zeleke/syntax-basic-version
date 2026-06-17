function Stats() {
  const stats = [
    {
      number: "50+",
      label: "Projects Delivered",
    },
    {
      number: "10+",
      label: "Industries Served",
    },
    {
      number: "24/7",
      label: "Support",
    },
    {
      number: "100%",
      label: "Client Focus",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">

        <div className="grid md:grid-cols-4 gap-8">

          {stats.map((item) => (
            <div
              key={item.label}
              className="text-center"
            >
              <h2
                className="
                  text-4xl
                  font-bold
                  text-[#1C2A53]
                "
              >
                {item.number}
              </h2>

              <p className="mt-2 text-slate-600">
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