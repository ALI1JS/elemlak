import { About } from "@/components/About";
import { Benefits } from "@/components/Benefits";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Specs } from "@/components/Specs";
import { Usage } from "@/components/Usage";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <About />
      <Benefits />
      <Usage />
      <Specs />
      <Footer />
    </main>
  );
}
