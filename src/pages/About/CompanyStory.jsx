function CompanyStory() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container-custom">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>

            <h2
              className="
                text-4xl
                font-bold
                text-[#1C2A53]
              "
            >
              Our Story
            </h2>

            <p className="mt-6 text-slate-600">
              We believe technology should simplify
              operations, improve customer experiences,
              and create measurable business value.
            </p>

            <p className="mt-4 text-slate-600">
              Our mission is to help businesses adopt
              modern technology solutions that drive
              efficiency, growth, and innovation.
            </p>

          </div>

          <div
            className="
              bg-white
              rounded-3xl
              h-[400px]
              shadow-sm
            "
          />

        </div>

      </div>
    </section>
  );
}

export default CompanyStory;