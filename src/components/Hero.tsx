"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle class for slow, atmospheric ambient glow
    class GlowParticle {
      x: number;
      y: number;
      radius: number;
      color: string;
      vx: number;
      vy: number;
      alpha: number;
      dAlpha: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 200 + 100;
        this.color = "197, 168, 128"; // Gold color rgb
        this.vx = (Math.random() - 0.5) * 0.2;
        this.vy = (Math.random() - 0.5) * 0.2;
        this.alpha = Math.random() * 0.15 + 0.05;
        this.dAlpha = (Math.random() - 0.5) * 0.002;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce walls
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Fade in/out
        this.alpha += this.dAlpha;
        if (this.alpha < 0.02 || this.alpha > 0.2) {
          this.dAlpha *= -1;
        }
      }

      draw(c: CanvasRenderingContext2D) {
        c.save();
        const gradient = c.createRadialGradient(
          this.x,
          this.y,
          0,
          this.x,
          this.y,
          this.radius
        );
        gradient.addColorStop(0, `rgba(${this.color}, ${this.alpha})`);
        gradient.addColorStop(1, "rgba(8, 8, 8, 0)");
        c.fillStyle = gradient;
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
    }

    const particles: GlowParticle[] = Array.from({ length: 8 }, () => new GlowParticle());

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const render = () => {
      ctx.fillStyle = "#080808";
      ctx.fillRect(0, 0, width, height);

      // Draw elegant grid
      ctx.strokeStyle = "rgba(197, 168, 128, 0.02)";
      ctx.lineWidth = 1;
      const gridSize = 80;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw particles
      particles.forEach((p) => {
        p.update();
        p.draw(ctx);
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-pitch flex flex-col justify-center items-center px-6 md:px-12">
      {/* Background Ambient Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Hero Narrative Overlay */}
      <div className="relative z-10 max-w-5xl text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-gold font-sans font-semibold">
            Columbia Scholar • USC George Lucas Fellow
          </span>
        </motion.div>

        {/* Big Editorial Headline */}
        <h1 className="font-serif text-5xl md:text-8xl lg:text-9xl tracking-tight text-ivory leading-[0.95] mb-8 font-light flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            VICTORIA
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-stroke-gold text-glow italic font-normal"
          >
            RENEE
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          className="text-sm md:text-lg tracking-[0.2em] text-ivory/60 uppercase font-sans mb-12 max-w-xl text-center leading-relaxed"
        >
          Writer <span className="text-gold mx-2">•</span> Filmmaker <span className="text-gold mx-2">•</span> Artivist
        </motion.p>
      </div>

      {/* Down Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
        className="absolute bottom-12 flex flex-col items-center space-y-2 pointer-events-none"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] text-gold/60">Scroll Exhibition</span>
        <div className="w-[1px] h-10 bg-gold/30 relative overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-gold"
          />
        </div>
      </motion.div>
    </section>
  );
}
