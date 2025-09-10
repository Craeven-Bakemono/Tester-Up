import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Benefits from "./components/Benefits";
import TrustSection from "./components/TrustSection";
import Footer from  "src/components/Footer.jsx";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";

export default function App() {
  return (
    <div className="font-sans text-gray-800 bg-white">
      <Hero />
      <HowItWorks />
      <Benefits />
      <TrustSection />
      <FAQ />
      <CTA />
      <Footer/>
    </div>
  );
}