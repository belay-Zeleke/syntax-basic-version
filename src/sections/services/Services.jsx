import {
  FaCode,
  FaGlobe,
  FaMobileAlt,
  FaCloud,
  FaCogs,
  FaTools,
  FaArrowRight,
} from "react-icons/fa";

function Services() {
  const services = [
    {
      icon: <FaCode />,
      title: "Custom Software Development",
      description:
        "Business-focused software solutions tailored to your unique workflows and operational needs.",
    },
    {
      icon: <FaGlobe />,
      title: "Web Development",
      description:
        "Modern, responsive websites and web applications built for performance and scalability.",
    },
    {
      icon: <FaMobileAlt />,
      title: "Mobile Development",
      description:
        "Native and cross-platform mobile applications for Android and iOS users.",
    },
    {
      icon: <FaCloud />,
      title: "Cloud Solutions",
      description:
        "Cloud infrastructure, deployment, migration and maintenance services.",
    },
    {
      icon: <FaCogs />,
      title: "Automation & Integrations",
      description:
        "Connect systems, automate repetitive tasks and improve operational efficiency.",
    },
    {
      icon: <FaTools />,
      title: "Support & Maintenance",
      description:
        "Ongoing updates, monitoring and technical support to keep systems running smoothly.",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container-custom">

        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="text-[#1C2A53] font-semibold">
            WHAT WE OFFER
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-[#1C2A53] mt-4">
            Technology Services Built For Growth
          </h2>

          <p className="mt-6 text-slate-600">
            We help businesses transform ideas into powerful digital
            solutions through modern software development and
            technology consulting.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service) => (
            <div
              key={service.title}
              className="
                bg-white
                p-8
                rounded-3xl
                border
                border-slate-100
                shadow-sm
                hover:shadow-2xl
                hover:-translate-y-3
                transition-all
                duration-300
                group
              "
            >

              <div
                className="
                  w-16
                  h-16
                  rounded-2xl
                  bg-gradient-to-br
                  from-[#1C2A53]
                  to-[#243B7A]
                  text-white
                  flex
                  items-center
                  justify-center
                  text-2xl
                "
              >
                {service.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold text-slate-800">
                {service.title}
              </h3>

              <p className="mt-4 text-slate-600 leading-relaxed">
                {service.description}
              </p>
              
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Services;
























// import { industries } from "../../data/industries";
// import { FaArrowRight } from "react-icons/fa";

// function Industries() {
//   return (
//     <section className="py-24 bg-white">
//       <div className="container-custom">

//         <div className="text-center max-w-3xl mx-auto">

//           <span className="text-[#1C2A53] font-semibold">
//             INDUSTRIES
//           </span>

//           <h2 className="text-4xl md:text-5xl font-bold text-[#1C2A53] mt-4">
//             Industries We Empower
//           </h2>

//           <p className="mt-6 text-slate-600">
//             We deliver industry-specific software solutions that help
//             organizations streamline operations and accelerate growth.
//           </p>

//         </div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

//           {industries.map((industry) => (
//             <div
//               key={industry.title}
//               className="
//                 bg-slate-50
//                 border
//                 border-slate-100
//                 rounded-3xl
//                 p-8
//                 hover:-translate-y-3
//                 hover:shadow-xl
//                 transition-all
//                 duration-300
//                 group
//               "
//             >

//               <div
//                 className="
//                   w-16
//                   h-16
//                   rounded-2xl
//                   bg-gradient-to-br
//                   from-[#1C2A53]
//                   to-[#243B7A]
//                   text-white
//                   flex
//                   items-center
//                   justify-center
//                   text-2xl
//                 "
//               >
//                 {industry.icon}
//               </div>

//               <h3 className="mt-6 text-2xl font-bold text-[#1C2A53]">
//                 {industry.title}
//               </h3>

//               <p className="mt-4 text-slate-600 leading-relaxed">
//                 {industry.description}
//               </p>

//               <div
//                 className="
//                   mt-6
//                   flex
//                   items-center
//                   gap-2
//                   text-[#1C2A53]
//                   font-semibold
//                   opacity-0
//                   group-hover:opacity-100
//                   transition
//                 "
//               >
//                 Explore Solutions
//                 <FaArrowRight />
//               </div>

//             </div>
//           ))}

//         </div>

//       </div>
//     </section>
//   );
// }

// export default Industries;