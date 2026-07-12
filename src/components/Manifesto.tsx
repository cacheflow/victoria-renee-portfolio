"use client";

import { motion } from "framer-motion";

export default function Manifesto() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  return (
    <section id="manifesto" className="relative bg-pitch py-24 md:py-36 overflow-hidden border-t border-gold/5">
      <div className="section-container max-w-4xl relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col space-y-12"
        >
          {/* Subheading tag */}
          <motion.div variants={itemVariants} className="flex items-center space-x-4">
            <div className="w-8 h-[1px] bg-gold" />
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-sans font-semibold">
              THE ARTIVIST MANIFESTO
            </span>
          </motion.div>

          {/* Primary Statement */}
          <motion.h2 
            variants={itemVariants} 
            className="font-serif text-3xl md:text-5xl lg:text-6xl tracking-tight text-ivory leading-tight font-light"
          >
            “I am not just an artist. <br />
            <span className="italic text-gold font-normal">I build movements.</span>”
          </motion.h2>

          {/* Expanded copy */}
          <motion.div 
            variants={itemVariants} 
            className="font-sans text-sm md:text-lg text-ivory/70 leading-relaxed font-light space-y-6 max-w-2xl"
          >
            <p>
              I use my production banner, <strong className="text-gold font-medium">Victoria Renee Productions</strong>, to create Afrosurrealist films, literature, audio narratives, and music centering people across the African diaspora living ordinary to extraordinary experiences.
            </p>
            <p>
              My background in mental health—holding an M.A. in Clinical Psychology with a specialization in forensics from Columbia University—deeply informs my character writing. It allows me to explore the sub-surface dialogues of human trauma, resilience, and emotion.
            </p>
            <p>
              This psychological synthesis led to my selection as a <strong className="text-gold font-medium">George Lucas Scholar</strong> at the University of Southern California (USC) School of Cinematic Arts, where I earned my MFA in Cinematic Writing.
            </p>
            <p className="italic text-ivory/90 font-serif text-lg md:text-xl border-l border-gold/30 pl-6 mt-8">
              "Through speculative technology, Afrosurrealism, and psychological drama, I aim to help underrepresented people feel seen, valued, and empowered."
            </p>
          </motion.div>

          {/* Impact summary counters */}
          <motion.div 
            variants={itemVariants} 
            className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-gold/10"
          >
            <div>
              <p className="font-serif text-3xl md:text-4xl text-gold font-light">170+</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/50 mt-1">Creatives Supported</p>
            </div>
            <div>
              <p className="font-serif text-3xl md:text-4xl text-gold font-light">USC</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/50 mt-1">George Lucas Scholar</p>
            </div>
            <div>
              <p className="font-serif text-3xl md:text-4xl text-gold font-light">Columbia</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/50 mt-1">Clinical Forensic Psych</p>
            </div>
            <div>
              <p className="font-serif text-3xl md:text-4xl text-gold font-light">2026</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/50 mt-1">Mayor's Grant Recipient</p>
            </div>
          </motion.div>

        </motion.div>
      </div>

      {/* Decorative vertical line */}
      <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-gold/10 to-transparent hidden md:block" />
    </section>
  );
}
