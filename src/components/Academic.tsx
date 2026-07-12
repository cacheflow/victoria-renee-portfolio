"use client";

import { motion } from "framer-motion";
import { FileText, Download, Shield } from "lucide-react";
import { SPEC_SCRIPTS } from "@/data/projects";

export default function Academic() {
  return (
    <section id="forensics" className="relative bg-pitch py-24 md:py-36 border-t border-gold/5">
      <div className="section-container max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Typography and Academic Narrative */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-[1px] bg-gold" />
              <span className="text-xs uppercase tracking-[0.3em] text-gold font-sans font-semibold">
                ACADEMIC SYNTHESIS
              </span>
            </div>

            <h2 className="font-serif text-3xl md:text-5xl text-ivory tracking-tight font-light leading-tight">
              The Forensic Mind <br />
              <span className="italic text-stroke-gold">& Cinematic Lens</span>
            </h2>

            <div className="font-sans text-sm md:text-base text-ivory/70 leading-relaxed font-light space-y-6">
              <p>
                My artistic voice is rooted in the study of the human mind. Having earned an M.A. in Clinical Psychology with a specialization in forensics from <strong className="text-gold font-medium">Columbia University</strong>, my creative narratives do not just display behavior—they analyze sub-surface motives, trauma, and psychological defense mechanisms.
              </p>
              <p>
                This forensic clinical framework allows me to step beyond traditional drama into the realm of <strong className="text-gold font-medium">Afrosurrealism</strong>, where mental conflicts, personified emotions (like Trinity's Id, Ego, and Superego in <span className="italic">Catharsis</span>), and speculative future technologies interact with historical culture.
              </p>
              <p>
                This synthesis earned me the honor of being named a <strong className="text-gold font-medium">George Lucas Fellow</strong> at the University of Southern California (USC) School of Cinematic Arts. While at USC, I served as co-president of the African American Cinema Society, continuing the legacy of its creator John Singleton, and established the AACS Scholarship to support future voices.
              </p>
            </div>

            {/* Accolades checklist style */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start space-x-3 p-3 bg-charcoal/50 border border-gold/5 rounded">
                <Shield size={16} className="text-gold flex-shrink-0 mt-0.5" />
                <span className="text-xs text-ivory/80 font-light">Columbia University Forensic Researcher Award</span>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-charcoal/50 border border-gold/5 rounded">
                <Shield size={16} className="text-gold flex-shrink-0 mt-0.5" />
                <span className="text-xs text-ivory/80 font-light">George Lucas Scholar Recipient</span>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-charcoal/50 border border-gold/5 rounded">
                <Shield size={16} className="text-gold flex-shrink-0 mt-0.5" />
                <span className="text-xs text-ivory/80 font-light">ViacomCBS / NAACP Fellowship</span>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-charcoal/50 border border-gold/5 rounded">
                <Shield size={16} className="text-gold flex-shrink-0 mt-0.5" />
                <span className="text-xs text-ivory/80 font-light">AACS Co-Presidency & Scholarship Founder</span>
              </div>
            </div>
          </div>

          {/* Right Side: Spec Script Portfolio Links */}
          <div className="lg:col-span-5 space-y-8">
            <h3 className="font-serif text-2xl text-gold italic font-light tracking-wide border-b border-gold/15 pb-4">
              Spec Script Samples
            </h3>
            
            <div className="space-y-6">
              {SPEC_SCRIPTS.map((script) => (
                <div
                  key={script.id}
                  className="group p-6 bg-charcoal border border-gold/10 hover:border-gold/30 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="mb-6">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-sans font-semibold">
                        {script.show}
                      </span>
                      <FileText size={16} className="text-gold/60 group-hover:text-gold transition-colors duration-300" />
                    </div>
                    <h4 className="font-serif text-xl text-ivory tracking-wide mb-3">
                      "{script.title}"
                    </h4>
                    <p className="text-xs text-ivory/60 font-light leading-relaxed">
                      {script.description}
                    </p>
                  </div>

                  <a
                    href={script.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-gold hover:text-ivory transition-colors duration-300 w-fit self-end"
                    data-cursor="link"
                  >
                    <span>Read Script</span>
                    <Download size={12} />
                  </a>
                </div>
              ))}
            </div>

            {/* Quote block */}
            <div className="p-6 border-l-2 border-gold bg-[#0e0e0e] italic font-serif text-xs md:text-sm text-ivory/80 leading-relaxed font-light mt-4">
              "We must understand the psychology of the wound in order to direct the beauty of the healing."
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
