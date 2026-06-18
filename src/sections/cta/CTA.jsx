import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

function CTA() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container-custom">

        <div
          className="
            relative
            bg-gradient-to-br
            from-[#1C2A53]
            to-[#243B7A]
            rounded-[40px]
            px-8
            md:px-16
            py-20
            text-center
            text-white
            overflow-hidden
          "
        >

          {/* Background Glow */}
          <div
            className="
              absolute
              -top-20
              -left-20
              w-72
              h-72
              bg-blue-400/20
              rounded-full
              blur-3xl
            "
          />

          <div
            className="
              absolute
              -bottom-20
              -right-20
              w-72
              h-72
              bg-indigo-400/20
              rounded-full
              blur-3xl
            "
          />

          <div className="relative z-10">

            <span
              className="
                inline-block
                px-4
                py-2
                bg-white/10
                rounded-full
                text-sm
                font-medium
              "
            >
              START YOUR DIGITAL TRANSFORMATION
            </span>

            <h2
              className="
                text-4xl
                md:text-5xl
                lg:text-6xl
                font-bold
                mt-8
                leading-tight
              "
            >
              Ready To Build
              <br />
              Your Next Project?
            </h2>

            <p
              className="
                mt-8
                text-slate-200
                max-w-2xl
                mx-auto
                text-lg
                leading-relaxed
              "
            >
              Whether you need a custom software platform,
              business automation system, mobile application
              or enterprise website, our team is ready to help.
            </p>

            <div
              className="
                flex
                flex-col
                sm:flex-row
                justify-center
                gap-4
                mt-10
              "
            >

              <Link
                to="/contact"
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  bg-white
                  text-[#1C2A53]
                  px-8
                  py-4
                  rounded-xl
                  font-semibold
                  hover:scale-105
                  transition
                "
              >
                Get Started
                <FaArrowRight />
              </Link>
{/* 
              <Link
                to="/projects"
                className="
                  inline-flex
                  items-center
                  justify-center
                  border
                  border-white/30
                  px-8
                  py-4
                  rounded-xl
                  font-semibold
                  hover:bg-white/10
                  transition
                "
              >
                View Our Work
              </Link> */}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default CTA;