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
      icon: <FaCode size={28} />,
      title: "Custom Software Development",
      description:
        "Tailor-made solutions designed around your business processes.",
    },
    {
      icon: <FaGlobe size={28} />,
      title: "Web Development",
      description:
        "Fast, responsive websites and enterprise web applications.",
    },
    {
      icon: <FaMobileAlt size={28} />,
      title: "Mobile Development",
      description:
        "Android and iOS applications with seamless experiences.",
    },
    {
      icon: <FaCloud size={28} />,
      title: "Cloud Solutions",
      description:
        "Secure and scalable cloud infrastructure for growth.",
    },
    {
      icon: <FaCogs size={28} />,
      title: "Automation & Integrations",
      description:
        "Automate workflows and connect business systems.",
    },
    {
      icon: <FaTools size={28} />,
      title: "Support & Maintenance",
      description:
        "Reliable updates, monitoring and long-term support.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container-custom">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#1C2A53]">
            Our Services
          </h2>

          <p className="mt-4 text-slate-500">
            Comprehensive software development services.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service) => (
            <div
              key={service.title}
              className="
                p-8
                rounded-2xl
                border
                hover:shadow-xl
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >
              <div className="text-[#1C2A53]">
                {service.icon}
              </div>

              <h3 className="mt-6 text-xl font-semibold">
                {service.title}
              </h3>

              <p className="mt-4 text-slate-600">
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