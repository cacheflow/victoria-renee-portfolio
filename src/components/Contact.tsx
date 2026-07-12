"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, ArrowUp, Mail } from "lucide-react";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // Simulate subscribe
    setSubmitted(true);
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="relative bg-[#080808] border-t border-gold/10 pt-24 pb-12">
      <div className="section-container max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-16">
          
          {/* Left Column: Big Editorial Headline and Pitch */}
          <div className="lg:col-span-6 space-y-8">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-[1px] bg-gold" />
              <span className="text-xs uppercase tracking-[0.3em] text-gold font-sans font-semibold">
                COLLABORATION
              </span>
            </div>

            <h2 className="font-serif text-4xl md:text-6xl text-ivory tracking-tight font-light leading-[1.1]">
              Let’s Reclaim the <br />
              <span className="italic text-stroke-gold text-glow">Cultural Canon</span>
            </h2>

            <p className="font-sans text-sm md:text-base text-ivory/60 leading-relaxed font-light max-w-md">
              Victoria Renee Productions, LLC is based bi-coastally in Atlanta, GA and Los Angeles, CA. We work with both domestic and international partners to combine art, technology, and forensic advocacy. Let's discuss bringing your creative vision to life.
            </p>

            {/* Social Grid */}
            <div className="flex space-x-6 pt-4">
              <a
                href="https://www.linkedin.com/in/victoria-renee-bell-ab20b258/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ivory/60 hover:text-gold transition-colors duration-300"
                data-cursor="link"
                aria-label="LinkedIn Profile"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="http://instagram.com/VictoriaReneeATL"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ivory/60 hover:text-gold transition-colors duration-300"
                data-cursor="link"
                aria-label="Instagram Profile"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/user/BrownCollegeBeauties"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ivory/60 hover:text-gold transition-colors duration-300"
                data-cursor="link"
                aria-label="YouTube Channel"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
              </a>
              <a
                href="mailto:contact@victoriarenee.net"
                className="text-ivory/60 hover:text-gold transition-colors duration-300"
                data-cursor="link"
                aria-label="Send Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Right Column: Newsletter Updates Form */}
          <div className="lg:col-span-6 space-y-8 bg-charcoal p-8 border border-gold/10">
            <div className="space-y-2">
              <h3 className="font-serif text-xl md:text-2xl text-ivory">Stay Connected</h3>
              <p className="text-xs text-gold/75 uppercase tracking-wider font-sans font-medium">
                Subscribe for project updates, script releases, and screenings.
              </p>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-gold/10 border border-gold/20 text-gold text-xs uppercase tracking-widest font-semibold text-center"
              >
                Thank you for subscribing!
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full bg-[#080808] border border-gold/20 focus:border-gold px-4 py-3 text-sm text-ivory placeholder-ivory/30 outline-none transition-all duration-300 font-sans font-light"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gold text-pitch hover:bg-transparent hover:text-gold border border-gold font-sans font-semibold uppercase text-xs tracking-[0.2em] py-3 transition-all duration-300 flex items-center justify-center space-x-2"
                  data-cursor="link"
                >
                  <span>Join updates</span>
                  <Send size={12} />
                </button>
              </form>
            )}

            <p className="text-[10px] text-ivory/40 font-light leading-relaxed">
              We respect your boundaries. We will only contact you for meaningful milestones, screenings, and publications.
            </p>
          </div>

        </div>

        {/* Bottom copyright details */}
        <div className="border-t border-gold/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-ivory/40">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
            <span>Victoria Renee Productions © 2026</span>
            <span className="hidden md:inline text-gold">•</span>
            <span>E2 • I2 • C2</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-gold/60 hover:text-gold transition-colors duration-300"
            data-cursor="link"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={12} />
          </button>
        </div>

      </div>
    </footer>
  );
}
