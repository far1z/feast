"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState, useRef, useEffect } from "react";

/* ============================================
   AI Orb Component

   A glowing, interactive orb that feels alive
   and suggests you can talk to Feast. Inspired
   by ChatGPT's conversational feel.

   Features:
   - Breathing/pulsing animation
   - Mouse-following glow
   - Click to expand chat input
   - Voice wave animations when "listening"
   - Ambient particle effects
   ============================================ */

// Floating particles around the orb
function OrbParticles({ isActive }: { isActive: boolean }) {
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    angle: (i / 12) * 360,
    delay: i * 0.1,
    size: 2 + Math.random() * 3,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute left-1/2 top-1/2 rounded-full bg-orange-400"
          style={{
            width: particle.size,
            height: particle.size,
          }}
          initial={{
            x: "-50%",
            y: "-50%",
            opacity: 0,
          }}
          animate={isActive ? {
            x: [
              "-50%",
              `calc(-50% + ${Math.cos(particle.angle * Math.PI / 180) * 60}px)`,
              "-50%",
            ],
            y: [
              "-50%",
              `calc(-50% + ${Math.sin(particle.angle * Math.PI / 180) * 60}px)`,
              "-50%",
            ],
            opacity: [0, 0.6, 0],
            scale: [0.5, 1, 0.5],
          } : {
            x: [
              "-50%",
              `calc(-50% + ${Math.cos(particle.angle * Math.PI / 180) * 40}px)`,
              "-50%",
            ],
            y: [
              "-50%",
              `calc(-50% + ${Math.sin(particle.angle * Math.PI / 180) * 40}px)`,
              "-50%",
            ],
            opacity: [0, 0.3, 0],
            scale: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: isActive ? 2 : 4,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// Voice wave visualization
function VoiceWaves({ isListening }: { isListening: boolean }) {
  const bars = 5;

  return (
    <div className="flex items-center justify-center gap-1 h-8">
      {Array.from({ length: bars }).map((_, i) => (
        <motion.div
          key={i}
          className="w-1 bg-white/80 rounded-full"
          animate={isListening ? {
            height: [8, 20 + Math.random() * 12, 8],
          } : {
            height: 8,
          }}
          transition={{
            duration: 0.4,
            delay: i * 0.1,
            repeat: isListening ? Infinity : 0,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export default function AIOrb() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const orbRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Mouse tracking for glow effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  // Track mouse position relative to orb
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!orbRef.current) return;
      const rect = orbRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set((e.clientX - centerX) * 0.3);
      mouseY.set((e.clientY - centerY) * 0.3);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Focus input when expanded
  useEffect(() => {
    if (isExpanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isExpanded]);

  // Hide hint after a few seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleOrbClick = () => {
    if (!isExpanded) {
      setIsExpanded(true);
      setShowHint(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Simulate AI thinking
    setIsThinking(true);
    setIsListening(false);

    setTimeout(() => {
      setIsThinking(false);
      setInputValue("");
      // Could add response handling here
    }, 2000);
  };

  const handleMicClick = () => {
    setIsListening(!isListening);
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {/* Hint tooltip */}
      <motion.div
        className="absolute bottom-full right-0 mb-4 whitespace-nowrap"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: showHint && !isExpanded ? 1 : 0, y: showHint && !isExpanded ? 0 : 10 }}
        transition={{ duration: 0.3 }}
      >
        <div className="bg-[#1A1A18] text-white text-sm px-4 py-2 rounded-full shadow-lg">
          Talk to Feast
          <div className="absolute bottom-0 right-6 translate-y-1/2 rotate-45 w-2 h-2 bg-[#1A1A18]" />
        </div>
      </motion.div>

      {/* Expanded chat input */}
      <motion.div
        className="absolute bottom-0 right-0 origin-bottom-right"
        initial={false}
        animate={{
          width: isExpanded ? 340 : 0,
          height: isExpanded ? "auto" : 0,
          opacity: isExpanded ? 1 : 0,
        }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
      >
        {isExpanded && (
          <motion.div
            className="bg-white rounded-3xl shadow-2xl shadow-orange-500/10 overflow-hidden border border-orange-100"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                  <motion.div
                    className="w-3 h-3 rounded-full bg-white"
                    animate={isThinking ? {
                      scale: [1, 1.2, 1],
                      opacity: [0.8, 1, 0.8],
                    } : {}}
                    transition={{ duration: 0.8, repeat: Infinity }}
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#1A1A18]">Feast</p>
                  <p className="text-xs text-[#6B6B68]">
                    {isThinking ? "Thinking..." : isListening ? "Listening..." : "Your food agent"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsExpanded(false)}
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 1l12 12M13 1L1 13" />
                </svg>
              </button>
            </div>

            {/* Chat area */}
            <div className="px-5 py-4 min-h-[120px] bg-gradient-to-b from-orange-50/50 to-white">
              <motion.p
                className="text-[#6B6B68] text-sm leading-relaxed"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {isThinking ? (
                  <span className="flex items-center gap-2">
                    <motion.span
                      className="inline-block w-2 h-2 rounded-full bg-orange-400"
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                    <motion.span
                      className="inline-block w-2 h-2 rounded-full bg-orange-400"
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                    />
                    <motion.span
                      className="inline-block w-2 h-2 rounded-full bg-orange-400"
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                    />
                  </span>
                ) : (
                  "Hi! I'm Feast. Tell me about your food preferences, dietary needs, or ask me anything about how I can help manage your groceries."
                )}
              </motion.p>
            </div>

            {/* Input area */}
            <form onSubmit={handleSubmit} className="px-4 py-3 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <div className="flex-1 relative">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={isListening ? "Listening..." : "Tell Feast what you need..."}
                    className="w-full px-4 py-3 bg-gray-50 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all"
                    disabled={isListening || isThinking}
                  />
                </div>

                {/* Mic button */}
                <motion.button
                  type="button"
                  onClick={handleMicClick}
                  className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors ${
                    isListening
                      ? "bg-orange-500 text-white"
                      : "bg-gray-100 text-[#6B6B68] hover:bg-gray-200"
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  {isListening ? (
                    <VoiceWaves isListening={isListening} />
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
                      <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
                    </svg>
                  )}
                </motion.button>

                {/* Send button */}
                <motion.button
                  type="submit"
                  className="w-11 h-11 rounded-full bg-[#1A1A18] text-white flex items-center justify-center disabled:opacity-50"
                  whileTap={{ scale: 0.95 }}
                  disabled={!inputValue.trim() || isThinking}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                </motion.button>
              </div>
            </form>
          </motion.div>
        )}
      </motion.div>

      {/* Main Orb */}
      <motion.div
        ref={orbRef}
        className="relative cursor-pointer"
        onClick={handleOrbClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        animate={isExpanded ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
      >
        {/* Outer glow rings */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(230,126,34,0.3) 0%, transparent 70%)",
            transform: "scale(2.5)",
          }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: [2.2, 2.8, 2.2],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(230,126,34,0.2) 0%, transparent 60%)",
            transform: "scale(1.8)",
          }}
          animate={{
            opacity: [0.4, 0.7, 0.4],
            scale: [1.6, 2, 1.6],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        />

        {/* Particles */}
        <OrbParticles isActive={false} />

        {/* Main orb body */}
        <motion.div
          className="relative w-16 h-16 rounded-full overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #F97316 0%, #EA580C 50%, #C2410C 100%)",
            boxShadow: "0 8px 32px rgba(249, 115, 22, 0.4), inset 0 2px 8px rgba(255,255,255,0.3)",
          }}
        >
          {/* Inner glow that follows mouse */}
          <motion.div
            className="absolute w-full h-full rounded-full"
            style={{
              x: glowX,
              y: glowY,
              background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4) 0%, transparent 50%)",
            }}
          />

          {/* Breathing core */}
          <motion.div
            className="absolute inset-2 rounded-full"
            style={{
              background: "radial-gradient(circle at 40% 40%, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.1) 50%, transparent 70%)",
            }}
            animate={{
              opacity: [0.6, 0.9, 0.6],
              scale: [0.95, 1.05, 0.95],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Center icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="white" opacity="0.9">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/>
                <circle cx="8" cy="10" r="1.5" />
                <circle cx="12" cy="10" r="1.5" />
                <circle cx="16" cy="10" r="1.5" />
              </svg>
            </motion.div>
          </div>
        </motion.div>

        {/* Pulse ring on hover */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-orange-400"
          initial={{ scale: 1, opacity: 0 }}
          whileHover={{
            scale: [1, 1.4],
            opacity: [0.5, 0],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
          }}
        />
      </motion.div>
    </div>
  );
}
