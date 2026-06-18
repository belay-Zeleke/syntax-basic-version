import { motion } from "framer-motion";
import logo from "../../assets/logo/syntax-logo.svg";

function Hero() {
  return (
    <section
      className="
        relative
        overflow-hidden
        min-h-screen
        flex
        items-center
        bg-gradient-to-br
        from-[#1C2A53]
        to-[#243B7A]
        text-white
        
      "
    >
      {/* Background Glow */}
      <div
        className="
          absolute
          top-0
          left-0
          w-96
          h-96
          bg-blue-500/20
          rounded-full
          blur-3xl
          animate-pulse
          
        "
      />

      <div
        className="
          absolute
          bottom-0
          right-0
          w-96
          h-96
          bg-indigo-500/20
          rounded-full
          blur-3xl
          animate-pulse
        "
      />

      <div className="container-custom relative z-10 py-5">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            
          >

            <span
              className="
                inline-block
                px-5
                py-2
                bg-white/10
                backdrop-blur-sm
                rounded-full
                text-sm
                font-medium
                mb-6
              "
            >
              Trusted Software Development Partner
            </span>

            <h1
              className="
                text-5xl
                lg:text-7xl
                font-bold
                leading-tight
              "
            >
              Building Digital Solutions For Modern Businesses
            </h1>

            <p
              className="
                mt-8
                text-lg
                text-slate-200
                max-w-xl
                leading-relaxed
              "
            >
              Syntax Software Solutions delivers custom software,
              web applications, mobile apps, cloud solutions,
              and business automation systems that help
              organizations scale efficiently.
            </p>

          

          </motion.div>

          {/* Right Side */}
          <motion.div
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="flex justify-center"
          >

            <div
              className="
                bg-white/10
                backdrop-blur-lg
                border
                border-white/20
                rounded-3xl
                p-10
                shadow-2xl
                max-w-md
                w-full
              "
            >

              <div className="text-center">

                <img
                  src={logo}
                  alt="Syntax Software Solutions"
                  className="
                    w-40
                    mx-auto
                    drop-shadow-2xl
                  "
                />

                <h3 className="text-2xl font-bold mt-8">
                  Syntax Software Solutions
                </h3>

                <p
                  className="
                    mt-4
                    text-slate-200
                    leading-relaxed
                  "
                >
                  Empowering Ethiopian and African businesses
                  through innovative software development,
                  digital transformation and scalable technology
                  solutions.
                </p>

                <div className="mt-8 space-y-3">

                  <div
                    className="
                      bg-white/10
                      rounded-xl
                      py-3
                    "
                  >
                    Custom Software Development
                  </div>

                  <div
                    className="
                      bg-white/10
                      rounded-xl
                      py-3
                    "
                  >
                    Web & Mobile Applications
                  </div>

                  <div
                    className="
                      bg-white/10
                      rounded-xl
                      py-3
                    "
                  >
                    Cloud & Business Automation
                  </div>

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Hero;