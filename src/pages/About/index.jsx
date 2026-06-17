import CompanyStory from "../../sections/about/CompanyStory";
import CoreValues from "../../sections/about/CoreValues";
import MainLayout from "../../components/layout/MainLayout";

function About() {
  return (
    <MainLayout>

      <section className="py-24">
        <div className="container-custom">

          <div className="max-w-4xl mx-auto text-center">

            <span className="text-[#1C2A53] font-semibold">
              ABOUT SYNTAX
            </span>

            <h1 className="text-5xl font-bold mt-4 text-[#1C2A53]">
              Empowering Businesses Through Technology
            </h1>

            <p className="mt-8 text-lg text-slate-600">
              Helping businesses transform digitally
              through innovative software solutions.
            </p>

          </div>

        </div>
      </section>

      <CompanyStory />
      <CoreValues />

    </MainLayout>
  );
}

export default About;