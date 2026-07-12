"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { X, Award, ExternalLink, Users } from "lucide-react";
import { Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-pitch/98 backdrop-blur-md flex justify-end">
      {/* Background click listener */}
      <div className="absolute inset-0 cursor-zoom-out" onClick={onClose} />

      {/* Main Drawer Content */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 200 }}
        className="relative w-full max-w-4xl bg-[#0c0c0c] border-l border-gold/15 min-h-screen z-10 flex flex-col justify-between"
      >
        {/* Top Sticky Bar */}
        <div className="sticky top-0 w-full flex justify-between items-center px-6 py-4 bg-[#0c0c0c]/90 backdrop-blur-md border-b border-gold/5 z-20">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">Exhibition View</span>
            <span className="font-serif text-sm text-ivory tracking-wide">{project.title}</span>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-ivory/80 hover:text-gold hover:border-gold transition-all duration-300"
            data-cursor="link"
            aria-label="Close exhibition modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable details */}
        <div className="flex-grow overflow-y-auto px-6 py-8 md:px-12 md:py-12 space-y-12">
          {/* Oversized Hero Media */}
          <div className="relative w-full aspect-video md:aspect-[21/9] overflow-hidden border border-gold/10">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-[2000ms] hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pitch via-pitch/40 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <span className="text-[10px] uppercase tracking-[0.3em] text-gold font-sans bg-pitch/80 backdrop-blur-md px-3 py-1.5 border border-gold/20">
                {project.subtitle}
              </span>
            </div>
          </div>

          {/* Grid Layout for details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Left Narrative Column */}
            <div className="md:col-span-2 space-y-8">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-gold block mb-2 font-medium">Logline</span>
                <p className="font-serif text-lg md:text-xl text-ivory italic leading-relaxed font-light">
                  "{project.logline}"
                </p>
              </div>

              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-gold block mb-2 font-medium">Narrative</span>
                <p className="font-sans text-sm md:text-base text-ivory/70 leading-relaxed font-light whitespace-pre-line">
                  {project.description}
                </p>
              </div>

              {project.phaseDetails && (
                <div>
                  <span className="text-xs uppercase tracking-[0.25em] text-gold block mb-4 font-medium">Project Outline & Phases</span>
                  <ul className="space-y-3 pl-4 border-l border-gold/20">
                    {project.phaseDetails.map((phase, idx) => (
                      <li key={idx} className="text-xs md:text-sm text-ivory/80 font-light flex items-start space-x-2">
                        <span className="text-gold mt-1">•</span>
                        <span>{phase}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Right Meta Column */}
            <div className="space-y-6">
              {/* Genres */}
              <div className="border-b border-gold/10 pb-4">
                <span className="text-xs uppercase tracking-[0.2em] text-gold font-medium block mb-2">Genres</span>
                <div className="flex flex-wrap gap-2">
                  {project.genres.map((g) => (
                    <span key={g} className="text-[10px] uppercase tracking-wider bg-gold/5 border border-gold/10 px-2 py-1 text-ivory/80">
                      {g}
                    </span>
                  ))}
                </div>
              </div>

              {/* Focus Areas */}
              <div className="border-b border-gold/10 pb-4">
                <span className="text-xs uppercase tracking-[0.2em] text-gold font-medium block mb-2">Themes</span>
                <div className="flex flex-wrap gap-2">
                  {project.focus.map((f) => (
                    <span key={f} className="text-[10px] uppercase tracking-wider bg-ivory/5 border border-ivory/10 px-2 py-1 text-ivory/60">
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* Credits */}
              {project.credits && (
                <div className="border-b border-gold/10 pb-4">
                  <span className="text-xs uppercase tracking-[0.2em] text-gold font-medium block mb-3 flex items-center gap-2">
                    <Users size={12} /> Team & Credits
                  </span>
                  <div className="space-y-2 text-xs">
                    {Object.entries(project.credits).map(([role, name]) => (
                      <div key={role} className="flex justify-between py-1">
                        <span className="text-ivory/50 font-light">{role}</span>
                        <span className="text-ivory font-medium">{name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* External Links */}
              {project.links && project.links.length > 0 && (
                <div className="pt-2">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 bg-gold text-pitch text-xs uppercase tracking-[0.2em] font-semibold px-5 py-3 border border-gold hover:bg-transparent hover:text-gold transition-all duration-300 w-full justify-center"
                      data-cursor="link"
                    >
                      <span>{link.label}</span>
                      <ExternalLink size={12} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Accolades Section */}
          {project.accolades && project.accolades.length > 0 && (
            <div className="pt-6 border-t border-gold/15 space-y-4">
              <span className="text-xs uppercase tracking-[0.25em] text-gold font-medium block flex items-center gap-2">
                <Award size={14} /> Accolades & Recognition
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.accolades.map((acc, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-[#101010] border border-gold/5 flex items-start space-x-3 transition-colors duration-300 hover:border-gold/20"
                  >
                    <Award className="text-gold flex-shrink-0 mt-0.5" size={16} />
                    <p className="text-xs md:text-sm text-ivory/80 font-light">{acc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#080808] border-t border-gold/5 flex justify-between items-center text-[9px] uppercase tracking-[0.2em] text-ivory/40">
          <span>Victoria Renee Productions © 2026</span>
          <span className="italic">Artivist Film Hub</span>
        </div>
      </motion.div>
    </div>
  );
}
