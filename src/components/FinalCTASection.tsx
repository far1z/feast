"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";

/* ============================================
   Final CTA Section
   "Let life take care of itself."
   Powerful closing with emotional appeal
   and ambient AI aura animations
   ============================================ */

// Floating grocery silhouettes in background
const floatingSilhouettes = [
  { shape: "apple", x: "10%", y: "20%", size: 40, delay: 0 },
  { shape: "carrot", x: "85%", y: "30%", size: 35, delay: 0.5 },
  { shape: "bread", x: "15%", y: "70%", size: 45, delay: 1 },
  { shape: "cheese", x: "80%", y: "75%", size: 38, delay: 1.5 },
  { shape: "leaf", x: "5%", y: "45%", size: 30, delay: 0.8 },
  { shape: "grape", x: "90%", y: "55%", size: 32, delay: 1.2 },
];

// Simple shape silhouettes
function Silhouette({ shape, x, y, size, delay }: {
  shape: string;
  x: string;
  y: string;
  size: number;
  delay: number;
}) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0.03, 0.08, 0.03],
        y: [0, -15, 0],
        rotate: [0, 5, 0],
      }}
      transition={{
        duration: 6 + delay,
        delay: delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="currentColor"
        className="text-orange-900"
      >
        {shape === "apple" && (
          <path d="M20 5c-3 0-5 2-5 5 0 0 0-3-3-5-2-1-5 1-5 4 0 5 8 15 13 20 5-5 13-15 13-20 0-3-3-5-5-4-3 2-3 5-3 5 0-3-2-5-5-5z" />
        )}
        {shape === "carrot" && (
          <path d="M20 35L8 15c0-5 5-10 12-10s12 5 12 10L20 35z" />
        )}
        {shape === "bread" && (
          <ellipse cx="20" cy="20" rx="15" ry="10" />
        )}
        {shape === "cheese" && (
          <path d="M5 30L20 5l15 25H5z" />
        )}
        {shape === "leaf" && (
          <path d="M20 5c-10 5-15 15-10 25 0 0 5-10 15-15-5 10-5 20 0 20 10-5 15-20 5-30-5 5-10 0-10 0z" />
        )}
        {shape === "grape" && (
          <g>
            <circle cx="15" cy="12" r="6" />
            <circle cx="25" cy="12" r="6" />
            <circle cx="20" cy="20" r="6" />
            <circle cx="12" cy="25" r="6" />
            <circle cx="28" cy="25" r="6" />
            <circle cx="20" cy="32" r="6" />
          </g>
        )}
      </svg>
    </motion.div>
  );
}

// AI Aura - swirling gradient background
function AIAura() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Primary swirl */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2"
        style={{
          background: "conic-gradient(from 0deg, transparent, rgba(230,126,34,0.08), transparent, rgba(230,126,34,0.05), transparent)",
          borderRadius: "50%",
        }}
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Secondary glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(230,126,34,0.1) 0%, transparent 60%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Soft spotlight */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full"
        style={{
          background: "radial-gradient(ellipse 50% 30% at 50% 30%, rgba(255,255,255,0.8) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}

// Magnetic CTA button
function MagneticCTA({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.15);
    y.set((e.clientY - centerY) * 0.15);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      style={{ x: xSpring, y: ySpring }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="magnetic-button group relative px-10 py-5 bg-[#1A1A18] text-white rounded-full text-lg font-medium overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/25"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "radial-gradient(circle at 50% 50%, rgba(230,126,34,0.2) 0%, transparent 70%)",
        }}
      />

      {/* Shimmer */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
          backgroundSize: "200% 100%",
        }}
        animate={{
          backgroundPosition: ["200% 0", "-200% 0"],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          repeatDelay: 0.5,
        }}
      />

      <span className="relative z-10 flex items-center gap-2">
        {children}
        <motion.span
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          →
        </motion.span>
      </span>
    </motion.button>
  );
}

export default function FinalCTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center py-32 overflow-hidden"
    >
      {/* AI Aura background */}
      <AIAura />

      {/* Floating silhouettes */}
      {floatingSilhouettes.map((silhouette, index) => (
        <Silhouette key={index} {...silhouette} />
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Small decorative element */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center"
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(230,126,34,0.2)",
                "0 0 0 20px rgba(230,126,34,0)",
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            <span className="text-2xl">✨</span>
          </motion.div>
        </motion.div>

        {/* Main headline */}
        <motion.h2
          className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Let life take care{" "}
          <span className="gradient-text">of itself.</span>
        </motion.h2>

        {/* Subheadline */}
        <motion.p
          className="text-xl md:text-2xl text-[#6B6B68] max-w-xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Feast launches soon. Be among the first to get an autonomous food agent.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <MagneticCTA>
            Request Early Access
          </MagneticCTA>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          className="flex flex-wrap justify-center gap-6 mt-12 text-sm text-[#6B6B68]"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
            No credit card required
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
            Early access priority
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
            Cancel anytime
          </span>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        className="absolute bottom-8 left-0 right-0 text-center text-sm text-[#6B6B68]/60"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 1 }}
      >
        <p>© 2024 Feast. Your life, handled.</p>
      </motion.footer>
    </section>
  );
}
