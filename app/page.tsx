import HeroSection from "@/components/hero-section";
import Services from "@/components/services";
import Appointments from "@/components/appointments";
import About from "@/components/about";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <Services />
      <About />
      <Appointments context="home" />
    </main>
  );
}
