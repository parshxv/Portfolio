import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Publications from "@/components/Publications";
import Portfolio from "@/components/Portfolio";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

export default function Home() {
  return (
    <div className="noise-overlay">
      <div className="global-grid" />
      <Navbar />
      <main>
        <Hero />
        <div className="section-divider" />
        <About />
        <div className="section-divider" />
        <Experience />
        <div className="section-divider" />
        <Publications />
        <div className="section-divider" />
        <Portfolio />
        <div className="section-divider" />
      </main>
      <Footer />
      <ChatBot />
    </div>
  );
}
