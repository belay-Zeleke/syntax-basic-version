// import { motion } from "framer-motion";

// function Hero() {
//   return (
//     <section className="bg-white py-28">
//       <div className="container-custom">
//         <div className="grid lg:grid-cols-2 gap-12 items-center">

//           <div>

//             <motion.span
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               className="
//                 inline-block
//                 px-4
//                 py-2
//                 rounded-full
//                 bg-sky-100
//                 text-[#1C2A53]
//                 font-medium
//               "
//             >
//               Trusted Software Development Partner
//             </motion.span>

//             <motion.h1
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: .6 }}
//               className="
//                 mt-6
//                 text-5xl
//                 lg:text-7xl
//                 font-bold
//                 leading-tight
//                 text-[#1C2A53]
//               "
//             >
//               Building Digital Solutions For Modern Businesses
//             </motion.h1>

//             <p className="mt-8 text-lg text-slate-600">
//               Syntax Software Solutions delivers custom software,
//               web applications, mobile apps, cloud solutions,
//               and business automation systems that help companies
//               scale efficiently.
//             </p>

//             <div className="flex gap-4 mt-10">

//               <button
//                 className="
//                   bg-[#1C2A53]
//                   text-white
//                   px-6
//                   py-4
//                   rounded-lg
//                 "
//               >
//                 Start Your Project
//               </button>

//               <button
//                 className="
//                   border
//                   px-6
//                   py-4
//                   rounded-lg
//                 "
//               >
//                 View Services
//               </button>

//             </div>

//           </div>

//           <div>

//             <div
//               className="
//                 bg-slate-100
//                 rounded-3xl
//                 h-[500px]
//                 flex
//                 items-center
//                 justify-center
//               "
//             >
//               <h3
//                 className="
//                   text-3xl
//                   font-bold
//                   text-[#1C2A53]
//                 "
//               >
//                 Syntax Software Solutions
//               </h3>
//             </div>

//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }

// export default Hero;













function Hero() {
  return (
    <section
      className="
        bg-gradient-to-br
        from-[#1C2A53]
        to-[#243B7A]
        text-white
        py-32
      "
    >
      <div className="container-custom">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>

            <span
              className="
                inline-block
                px-4
                py-2
                bg-white/10
                rounded-full
                mb-6
              "
            >
              Trusted Software Development Partner
            </span>

            <h1
              className="
                text-5xl
                lg:text-6xl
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
              "
            >
              Custom software, web applications,
              mobile apps, cloud solutions and
              business automation systems.
            </p>

            <div className="flex gap-4 mt-10">

              <button
                className="
                  bg-white
                  text-[#1C2A53]
                  px-8
                  py-4
                  rounded-lg
                  font-semibold
                "
              >
                Start Your Project
              </button>

              <button
                className="
                  border
                  border-white
                  px-8
                  py-4
                  rounded-lg
                "
              >
                View Services
              </button>

            </div>

          </div>

          <div>

            <div
              className="
                bg-white/10
                backdrop-blur
                rounded-3xl
                p-10
              "
            >
              <div className="grid grid-cols-2 gap-6">

                <div className="bg-white rounded-xl p-6 text-black">
                  <h3 className="font-bold">50+</h3>
                  <p>Projects</p>
                </div>

                <div className="bg-white rounded-xl p-6 text-black">
                  <h3 className="font-bold">10+</h3>
                  <p>Industries</p>
                </div>

                <div className="bg-white rounded-xl p-6 text-black">
                  <h3 className="font-bold">24/7</h3>
                  <p>Support</p>
                </div>

                <div className="bg-white rounded-xl p-6 text-black">
                  <h3 className="font-bold">100%</h3>
                  <p>Client Focus</p>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;