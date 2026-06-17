import MainLayout from "../../components/layout/MainLayout";
import TechStack from "../../sections/services/TechStack";

function Services() {
  const services = [
    "Custom Software Development",
    "Web Development",
    "Mobile Development",
    "UI/UX Design",
    "Cloud Solutions",
    "Automation & Integrations",
    "Support & Maintenance",
  ];

  return (
    <MainLayout>
      <section className="py-24">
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
              maintain digital products that drive growth.
            </p>

          </div>

          <div className="grid lg:grid-cols-3 gap-8 mt-16">

            {services.map((service) => (
              <div
                key={service}
                className="
                  border
                  rounded-2xl
                  p-8
                  hover:shadow-lg
                  transition
                "
              >
                <h3 className="text-xl font-semibold text-[#1C2A53]">
                  {service}
                </h3>

                <p className="mt-4 text-slate-600">
                  Professional solutions tailored to your
                  business requirements.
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