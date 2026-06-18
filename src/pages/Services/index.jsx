import MainLayout from "../../components/layout/MainLayout";
import TechStack from "../../sections/services/TechStack";

import {
  FaCode,
  FaGlobe,
  FaMobileAlt,
  FaPalette,
  FaCloud,
  FaCogs,
  FaTools,
} from "react-icons/fa";

function Services() {
  const services = [
    {
      icon: <FaCode />,
      title: "Custom Software Development",
      description:
        "Tailor-made software solutions built around your business workflows and objectives.",
    },
    {
      icon: <FaGlobe />,
      title: "Web Development",
      description:
        "Modern, responsive websites and web applications designed for performance and scalability.",
    },
    {
      icon: <FaMobileAlt />,
      title: "Mobile Development",
      description:
        "Cross-platform and native mobile applications with exceptional user experiences.",
    },
    {
      icon: <FaCloud />,
      title: "Cloud Solutions",
      description:
        "Secure cloud infrastructure, deployment pipelines and scalable hosting solutions.",
    },
    {
      icon: <FaCogs />,
      title: "Automation & Integrations",
      description:
        "Connect systems and automate repetitive processes to improve efficiency.",
    },
    {
      icon: <FaTools />,
      title: "Support & Maintenance",
      description:
        "Continuous monitoring, updates, optimization and long-term technical support.",
    },
  ];

  return (
    <MainLayout>

      <section className="py-24 bg-white">

        <div className="container-custom">

          <div className="text-center max-w-3xl mx-auto">

            <span className="text-[#1C2A53] font-semibold">
              OUR SERVICES
            </span>

            <h1 className="text-5xl font-bold mt-4 text-[#1C2A53]">
              End-to-End Software Development Services
            </h1>

            <p className="mt-6 text-slate-600">
              We help businesses design, build, deploy and
              maintain digital products that drive growth,
              efficiency and innovation.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

            {services.map((service) => (
              <div
                key={service.title}
                className="
                  bg-white
                  border
                  border-slate-200
                  rounded-3xl
                  p-8
                  shadow-sm
                  hover:shadow-xl
                  hover:-translate-y-2
                  transition-all
                  duration-300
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

                <h3
                  className="
                    mt-6
                    text-2xl
                    font-bold
                    text-[#1C2A53]
                  "
                >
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

      <TechStack />

    </MainLayout>
  );
}

export default Services;