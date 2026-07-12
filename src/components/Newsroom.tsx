"use client";

import { motion } from "framer-motion";
import { PRESS_ITEMS } from "@/data/projects";
import { ArrowUpRight, Award, Compass, Newspaper } from "lucide-react";

export default function Newsroom() {
  const grants = [
    { title: "National Black Arts Festival", type: "Artist Project Fund Recipient (2026)" },
    { title: "Atlanta Mayor's Office of Cultural Affairs", type: "Individual Artist Grant Recipient (2026, 2024)" },
    { title: "Invest Atlanta", type: "Creative Industries Grant Recipient (2023)" },
    { title: "CBS Leadership Pipeline", type: "Director Pipeline Selection (2022)" }
  ];

  return (
    <section id="press" className="relative bg-pitch py-24 md:py-36 border-t border-gold/5">
      <div className="section-container max-w-6xl">
        
        {/* Title */}
        <div className="mb-16 md:mb-24">
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-sans font-semibold block mb-3">
            RECOGNITION
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-ivory tracking-tight font-light">
            Newsroom & <span className="italic text-stroke-gold text-glow">Grants</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Curated Press Clips */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[10px] uppercase tracking-[0.25em] text-gold font-semibold block border-b border-gold/15 pb-2">
              Select Press Articles & Spotlights
            </span>

            <div className="divide-y divide-gold/10">
              {PRESS_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="py-6 flex justify-between items-start group"
                >
                  <div className="space-y-1.5 max-w-[85%]">
                    <span className="text-[10px] uppercase tracking-wider text-gold font-medium">
                      {item.publication}
                    </span>
                    <h3 className="font-serif text-lg md:text-xl text-ivory/90 group-hover:text-gold transition-colors duration-300">
                      {item.title}
                    </h3>
                  </div>

                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full border border-gold/10 flex items-center justify-center text-gold/60 group-hover:text-gold group-hover:border-gold transition-all duration-300 mt-2"
                      data-cursor="link"
                      aria-label={`Read article from ${item.publication}`}
                    >
                      <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <div className="w-10 h-10 flex items-center justify-center text-ivory/20 mt-2">
                      <Newspaper size={14} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Grants & Fellowships */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 bg-charcoal border border-gold/10 space-y-6">
              <span className="text-[10px] uppercase tracking-[0.25em] text-gold font-semibold block flex items-center gap-2 border-b border-gold/15 pb-3">
                <Award size={14} /> Financial Awards & Fellowships
              </span>

              <div className="space-y-6">
                {grants.map((grant) => (
                  <div key={grant.title} className="space-y-1">
                    <h4 className="font-serif text-lg text-ivory/90">{grant.title}</h4>
                    <p className="text-xs text-gold/70 font-light uppercase tracking-wider">{grant.type}</p>
                  </div>
                ))}
              </div>

              {/* Fellowship callout block */}
              <div className="pt-6 border-t border-gold/10 flex items-start space-x-3 text-xs text-ivory/60 font-light leading-relaxed">
                <Compass className="text-gold flex-shrink-0" size={14} />
                <span>
                  Victoria Renee was also the recipient of the prestigious ViacomCBS/NAACP Fellowship, fueling her narrative development at USC School of Cinematic Arts.
                </span>
              </div>
            </div>

            {/* Hidden Know-hows Podcast banner */}
            <a 
              href="https://open.spotify.com/episode/5AwErDy3vieb2717rRp5pu" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block p-6 border border-gold/10 hover:border-gold/30 bg-[#0e0e0e] transition-all duration-300 group"
              data-cursor="link"
            >
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <span className="text-[9px] uppercase tracking-widest text-gold font-semibold">Podcast Spotlight</span>
                  <h4 className="font-serif text-base text-ivory group-hover:text-gold transition-colors duration-300">
                    Listen on Hidden Know-Hows
                  </h4>
                  <p className="text-[10px] text-ivory/50 font-light">Discussing art, technology, and clinical forensic advocacy.</p>
                </div>
                <ArrowUpRight size={16} className="text-gold/50 group-hover:text-gold transition-all" />
              </div>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
