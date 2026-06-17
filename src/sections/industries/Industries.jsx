import { industries } from "../../data/industries";

function Industries() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container-custom">

        <div className="text-center">

          <h2 className="text-4xl font-bold text-[#1C2A53]">
            Industries We Serve
          </h2>

          <p className="mt-4 text-slate-500">
            Delivering tailored software solutions across multiple sectors.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-16">

          {industries.map((industry) => (
            <div
              key={industry.title}
              className="
                bg-white
                rounded-2xl
                p-8
                shadow-sm
                hover:shadow-lg
                transition
              "
            >
              <h3 className="text-2xl font-semibold text-[#1C2A53]">
                {industry.title}
              </h3>

              <p className="mt-4 text-slate-600">
                {industry.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Industries;