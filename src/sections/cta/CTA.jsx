import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="py-24 bg-[#1C2A53] text-white">
      <div className="container-custom text-center">

        <h2 className="text-4xl font-bold">
          Ready To Build Your Next Project?
        </h2>

        <p className="mt-6 text-slate-300 max-w-2xl mx-auto">
          Let's discuss how Syntax Software Solutions can
          help transform your business with modern technology.
        </p>

        <Link
          to="/contact"
          className="
            inline-block
            mt-8
            bg-white
            text-[#1C2A53]
            px-8
            py-4
            rounded-lg
            font-semibold
          "
        >
          Get Started
        </Link>

      </div>
    </section>
  );
}

export default CTA;