import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WorkStreams from "@/components/WorkStreams";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <WorkStreams />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
