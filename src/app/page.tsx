import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Cursor from "@/components/Cursor";
import Manifesto from "@/components/Manifesto";
import Exhibition from "@/components/Exhibition";
import Academic from "@/components/Academic";
import Community from "@/components/Community";
import Newsroom from "@/components/Newsroom";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-pitch overflow-hidden">
      {/* Luxurious Custom Cursor */}
      <Cursor />

      {/* Floating Dynamic Navbar */}
      <Navbar />

      {/* Main Narrative Sections */}
      <main className="relative z-10 w-full flex flex-col">
        {/* Landing Hero */}
        <Hero />

        {/* The Manifesto / Conceptual Core */}
        <Manifesto />

        {/* Selected Works Exhibition */}
        <Exhibition />

        {/* Forensic Psychology & Spec Scripts */}
        <Academic />

        {/* Community Initiatives */}
        <Community />

        {/* News, Press & Grants */}
        <Newsroom />

        {/* Collaboration & Footer */}
        <Contact />
      </main>
    </div>
  );
}
