"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const [hoveredEl, setHoveredEl] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 40, stiffness: 400, mass: 0.4 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    // Track custom hover elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Look for data-cursor attributes
      const interactiveEl = target.closest("[data-cursor]");
      if (interactiveEl) {
        const cursorType = interactiveEl.getAttribute("data-cursor");
        setHoveredEl(cursorType);
      } else {
        setHoveredEl(null);
      }
    };

    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY, isVisible]);

  if (typeof window !== "undefined" && window.matchMedia("(max-width: 768px)").matches) {
    return null;
  }

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Follower Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-gold/40 pointer-events-none z-50 mix-blend-difference flex items-center justify-center"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: hoveredEl === "project" ? 80 : hoveredEl === "play" ? 80 : hoveredEl === "link" ? 48 : 32,
          height: hoveredEl === "project" ? 80 : hoveredEl === "play" ? 80 : hoveredEl === "link" ? 48 : 32,
          backgroundColor: hoveredEl === "project" || hoveredEl === "play" ? "rgba(197, 168, 128, 0.15)" : "rgba(197, 168, 128, 0)",
          borderColor: hoveredEl === "project" || hoveredEl === "play" || hoveredEl === "link" ? "rgba(197, 168, 128, 1)" : "rgba(197, 168, 128, 0.4)",
        }}
      >
        {(hoveredEl === "project" || hoveredEl === "play") && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[10px] font-serif tracking-[0.2em] uppercase text-gold"
          >
            {hoveredEl === "project" ? "VIEW" : "PLAY"}
          </motion.span>
        )}
      </motion.div>

      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-gold pointer-events-none z-50 mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: hoveredEl ? 0 : 1,
        }}
      />
    </>
  );
}
