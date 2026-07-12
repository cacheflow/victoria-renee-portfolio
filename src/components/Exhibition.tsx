"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SELECTED_PROJECTS, Project } from "@/data/projects";
import ProjectModal from "./ProjectModal";

export default function Exhibition() {
  const [activeProject, setActiveProject] = useState<Project>(SELECTED_PROJECTS[0]);
  const [modalProject, setModalProject] = useState<Project | null>(null);

  return (
    <section id="exhibition" className="relative bg-pitch min-h-screen py-24 border-t border-gold/5 flex flex-col justify-center">
      {/* Background visual grid element */}
      <div className="absolute inset-0 grid-glow-effect pointer-events-none opacity-20" />

      <div className="section-container relative z-10 w-full">
        {/* Title */}
        <div className="mb-16 md:mb-24">
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-sans font-semibold block mb-3">
            CURATED PORTFOLIO
          </span>
          <h2 className="font-serif text-4xl md:text-6xl text-ivory tracking-tight font-light">
            Selected <span className="italic text-stroke-gold">Exhibitions</span>
          </h2>
        </div>

        {/* Dynamic Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch min-h-[550px]">
          
          {/* Left Column: Interactive Project Index */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
            {SELECTED_PROJECTS.map((project, index) => {
              const isActive = activeProject.id === project.id;
              const leadingZero = String(index + 1).padStart(2, "0");

              return (
                <div
                  key={project.id}
                  onMouseEnter={() => setActiveProject(project)}
                  onClick={() => setModalProject(project)}
                  className="group relative border-b border-gold/10 pb-6 pt-4 cursor-pointer flex justify-between items-center transition-all duration-500"
                  data-cursor="project"
                >
                  {/* Sliding highlight bar */}
                  <motion.div
                    className="absolute bottom-0 left-0 h-[1.5px] bg-gold z-10"
                    initial={{ width: 0 }}
                    animate={{ width: isActive ? "100%" : "0%" }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  />

                  {/* Left Metadata text */}
                  <div className="flex items-start space-x-6">
                    <span className="font-sans text-[10px] md:text-xs tracking-widest text-gold/60 font-semibold mt-1">
                      {leadingZero}
                    </span>
                    <div className="flex flex-col">
                      <h3
                        className={`font-serif text-2xl md:text-4xl tracking-tight transition-all duration-300 ${
                          isActive ? "text-gold font-normal" : "text-ivory/70 group-hover:text-ivory"
                        }`}
                      >
                        {project.title}
                      </h3>
                      <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-ivory/50 mt-1">
                        {project.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Icon indicator */}
                  <div className="relative overflow-hidden w-8 h-8 flex items-center justify-center border border-gold/10 group-hover:border-gold rounded-full transition-colors duration-300">
                    <ArrowUpRight
                      size={14}
                      className="text-gold/50 group-hover:text-gold transition-transform duration-300 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Immersive Image Preview */}
          <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-center items-center">
            <div className="relative w-full aspect-[3/4] overflow-hidden border border-gold/15 bg-charcoal shadow-2xl flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 w-full h-full"
                >
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-pitch via-transparent to-pitch/30" />
                </motion.div>
              </AnimatePresence>

              {/* Title Overlay in Image Corner */}
              <div className="absolute bottom-6 left-6 right-6 z-10 flex justify-between items-end">
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase tracking-[0.3em] text-gold/80 bg-pitch/80 px-2 py-1 border border-gold/10">
                    {activeProject.genres[0]}
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Exhibition Detail Drawer */}
      <AnimatePresence>
        {modalProject && (
          <ProjectModal
            project={modalProject}
            onClose={() => setModalProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
