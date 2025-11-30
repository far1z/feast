"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

/* ============================================
   Trust Section
   "Private. Personal. Yours."
   Builds confidence with privacy-first messaging
   and subtle, calming animations
   ============================================ */

const trustPoints = [
  {
    icon: "🔒",
    title: "Private by default",
    description: "Your data stays yours. End-to-end encryption keeps your food habits completely private.",
  },
  {
    icon: "✓",
    title: "You approve rules once",
    description: "Set your preferences, budgets, and boundaries. Then let Feast handle the rest.",
  },
  {
    icon: "🎯",
    title: "Your agent adapts — not advertises",
    description: "No sponsored products. No paid placements. Just what's best for you.",
  },
  {
    icon: "🚫",
    title: "No tracking, no selling data, ever",
    description: "We make money when you save time, not when we sell your information.",
  },
];

// Animated trust point with icon pulse
function TrustPoint({
  icon,
  title,
  description,
  index,
}: {
  icon: string;
  title: string;
  description: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className="flex gap-5 items-start"
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      {/* Icon with pulse effect */}
      <motion.div
        className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center text-xl"
        initial={{ scale: 0.8 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{
          delay: index * 0.15 + 0.2,
          type: "spring",
          stiffness: 200,
        }}
        whileHover={{ scale: 1.1 }}
      >
        <motion.span
          animate={isInView ? {
            scale: [1, 1.1, 1],
          } : {}}
          transition={{
            delay: index * 0.15 + 0.5,
            duration: 2,
            repeat: Infinity,
            repeatDelay: 3,
          }}
        >
          {icon}
        </motion.span>
      </motion.div>

      {/* Text content */}
      <div>
        <h3 className="text-lg font-semibold text-[#1A1A18] mb-1">
          {title}
        </h3>
        <p className="text-[#6B6B68] leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

// Decorative shield illustration
function ShieldIllustration() {
  return (
    <motion.div
      className="relative w-64 h-64 md:w-80 md:h-80"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      {/* Outer glow */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(230,126,34,0.1) 0%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Shield shape */}
      <div className="absolute inset-8 md:inset-12">
        <motion.svg
          viewBox="0 0 100 120"
          className="w-full h-full"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {/* Shield outline */}
          <motion.path
            d="M50 5 L90 20 L90 55 Q90 90 50 115 Q10 90 10 55 L10 20 Z"
            fill="none"
            stroke="rgba(230,126,34,0.3)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 0.5 }}
          />

          {/* Inner shield fill */}
          <motion.path
            d="M50 15 L80 27 L80 55 Q80 82 50 103 Q20 82 20 55 L20 27 Z"
            fill="rgba(230,126,34,0.05)"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.5 }}
          />

          {/* Checkmark */}
          <motion.path
            d="M35 55 L45 65 L65 45"
            fill="none"
            stroke="#E67E22"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 2 }}
          />
        </motion.svg>
      </div>

      {/* Floating particles around shield */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-orange-300/30"
          style={{
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`,
          }}
          animate={{
            y: [0, -10, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        />
      ))}
    </motion.div>
  );
}

export default function TrustSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-200px" });

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-40 px-6 overflow-hidden"
    >
      {/* Section divider */}
      <div className="gradient-line max-w-4xl mx-auto mb-20" />

      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left side - Content */}
          <div>
            {/* Header */}
            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-4"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              Private. Personal.{" "}
              <span className="gradient-text">Yours.</span>
            </motion.h2>

            <motion.p
              className="text-xl text-[#6B6B68] mb-12 max-w-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Your food, your data, your life — handled securely.
            </motion.p>

            {/* Trust points */}
            <div className="space-y-8">
              {trustPoints.map((point, index) => (
                <TrustPoint key={index} {...point} index={index} />
              ))}
            </div>
          </div>

          {/* Right side - Illustration */}
          <div className="flex justify-center lg:justify-end">
            <ShieldIllustration />
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full pointer-events-none opacity-30"
        style={{
          background: "radial-gradient(ellipse at 80% 50%, rgba(230,126,34,0.05) 0%, transparent 50%)",
        }}
      />
    </section>
  );
}
