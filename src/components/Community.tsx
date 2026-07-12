"use client";

import { motion } from "framer-motion";
import { Users, Heart, Sparkles } from "lucide-react";

export default function Community() {
  const initiatives = [
    {
      title: "Creative Cornerstone Collective",
      tagline: "Cultivating Character & Culture",
      desc: "An artist hub founded to cultivate and celebrate craft, character, culture, and community. CCC serves as a physical and virtual sanctuary for creators to gather, share knowledge, find support, and collaborate on project generation.",
      icon: Sparkles,
    },
    {
      title: "Film Family Organization",
      tagline: "170+ Atlanta Creatives Supported",
      desc: "Co-founded to support filmmakers and actors of color across Metro Atlanta from 2019 to 2024. FFO hosted table reads, networking opportunities, workshops, and resource-sharing networks to establish sustainable production pipelines.",
      icon: Users,
    },
    {
      title: "African American Cinema Society",
      tagline: "Continuing Singleton's Legacy",
      desc: "Serving as co-president of the USC AACS (originally established by director John Singleton), I spearheaded structural change and co-created the official AACS Scholarship to fund next-generation Black cinematic voices.",
      icon: Heart,
    }
  ];

  return (
    <section id="community" className="relative bg-[#0b0b0b] py-24 md:py-36 border-t border-gold/5">
      <div className="section-container max-w-6xl">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-sans font-semibold block mb-3">
              CULTURAL IMPACT
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-ivory tracking-tight font-light">
              Building Spaces for <br />
              <span className="italic text-stroke-gold text-glow">Collective Growth</span>
            </h2>
          </div>
          <p className="font-sans text-xs md:text-sm text-ivory/60 font-light max-w-sm leading-relaxed">
            "Art thrives in community. I design structural environments that empower and sustain creators of color."
          </p>
        </div>

        {/* Curation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {initiatives.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                key={item.title}
                className="group relative p-8 bg-pitch border border-gold/5 hover:border-gold/25 transition-all duration-500 flex flex-col justify-between"
              >
                {/* Decorative border highlight */}
                <div className="absolute top-0 left-0 w-[1px] h-0 bg-gold transition-all duration-500 group-hover:h-full" />
                <div className="absolute top-0 left-0 w-0 h-[1px] bg-gold transition-all duration-500 group-hover:w-full" />

                <div className="space-y-6">
                  <div className="w-12 h-12 bg-gold/5 border border-gold/15 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-pitch transition-all duration-500">
                    <Icon size={20} />
                  </div>

                  <div>
                    <h3 className="font-serif text-xl md:text-2xl text-ivory tracking-wide group-hover:text-gold transition-colors duration-300">
                      {item.title}
                    </h3>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-gold/60 font-semibold block mt-1.5">
                      {item.tagline}
                    </span>
                  </div>

                  <p className="text-xs md:text-sm text-ivory/65 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-gold/5 flex justify-between items-center">
                  <span className="text-[9px] uppercase tracking-widest text-ivory/40">Initiative phase</span>
                  <span className="text-[9px] uppercase tracking-widest text-gold font-semibold">Active</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

