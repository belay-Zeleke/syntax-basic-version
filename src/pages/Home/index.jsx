import MainLayout from "../../components/layout/MainLayout";

import Hero from "../../sections/hero/Hero";
import Stats from "../../sections/stats/Stats";
import Services from "../../sections/services/Services";
import Industries from "../../sections/industries/Industries";
import Projects from "../../sections/projects/Projects";
import WhyChoose from "../../sections/whyChoose/WhyChoose";
import Process from "../../sections/process/Process";
import Testimonials from "../../sections/testimonials/Testimonials";
import CTA from "../../sections/cta/CTA";
import FadeUp from "../../components/common/FadeUp";
import Technology from "../../sections/technology/Technology";

function Home() {
  return (
    <MainLayout>
      <Hero />
      <Stats />
      
      <FadeUp>
        <Services />
      </FadeUp>

      <FadeUp>
        <Industries />
      </FadeUp>

      <FadeUp>
        <Projects />
      </FadeUp>

      <FadeUp>
        <Technology />
      </FadeUp>

      <FadeUp>
        <WhyChoose />
      </FadeUp>

      <FadeUp>
        <Process />
      </FadeUp>

      <FadeUp>
        <Testimonials />
      </FadeUp>

      <FadeUp>
        <CTA />
      </FadeUp>

    </MainLayout>
  );
}

export default Home;