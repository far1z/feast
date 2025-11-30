"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

/* ============================================
   The Promise Section
   "Never think about groceries again"
   Features elegant animated cards showing
   what Feast handles for you
   ============================================ */

const promises = [
  {
    title: "Keep me stocked",
    description: "Your pantry never runs empty. Feast monitors what you have and orders before you run out.",
    icon: "📦",
  },
  {
    title: "Plan my meals",
    description: "Personalized weekly menus based on your tastes, dietary needs, and what's already in your kitchen.",
    icon: "📋",
  },
  {
    title: "Build my weekly cart",
    description: "Smart shopping lists that optimize for freshness, variety, and what you actually need.",
    icon: "🛒",
  },
  {
    title: "Compare stores automatically",
    description: "Find the best prices across multiple stores without lifting a finger.",
    icon: "💰",
  },
  {
    title: "Place orders for me",
    description: "Seamless ordering and delivery scheduling that fits your life, not the other way around.",
    icon: "✨",
  },
  {
    title: "Adapt to my schedule",
    description: "Busy week? Quiet weekend? Your agent adjusts meal complexity and timing accordingly.",
    icon: "🗓",
  },
];

// Individual promise card with tilt and fade animation
function PromiseCard({
  title,
  description,
  icon,
  index
}: {
  title: string;
  description: string;
  icon: string;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={cardRef}
      className="glass-card rounded-3xl p-8 relative overflow-hidden group cursor-default"
      initial={{ opacity: 0, y: 60, rotateX: -10 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{
        y: -8,
        transition: { duration: 0.3 }
      }}
    >
      {/* Subtle gradient overlay on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 50% 0%, rgba(230,126,34,0.05) 0%, transparent 60%)",
        }}
      />

      {/* Icon */}
      <motion.div
        className="text-4xl mb-5"
        initial={{ scale: 0.8 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ delay: index * 0.1 + 0.3, type: "spring", stiffness: 200 }}
      >
        {icon}
      </motion.div>

      {/* Title */}
      <h3 className="text-xl font-semibold text-[#1A1A18] mb-3">
        {title}
      </h3>

      {/* Description */}
      <p className="text-[#6B6B68] leading-relaxed">
        {description}
      </p>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-24 h-24 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(circle at 100% 0%, rgba(230,126,34,0.1) 0%, transparent 70%)",
          }}
        />
      </div>
    </motion.div>
  );
}

export default function PromiseSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-200px" });

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-40 px-6"
    >
      {/* Section divider */}
      <div className="gradient-line max-w-4xl mx-auto mb-20" />

      {/* Section header */}
      <div className="max-w-4xl mx-auto text-center mb-20">
        <motion.h2
          className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          Never think about groceries again.
        </motion.h2>

        <motion.p
          className="text-xl md:text-2xl text-[#6B6B68] max-w-xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Feast learns your tastes, your budget, your routines — and handles everything.
        </motion.p>
      </div>

      {/* Promise cards grid */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {promises.map((promise, index) => (
            <PromiseCard key={index} {...promise} index={index} />
          ))}
        </div>
      </div>

      {/* Background accent */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none opacity-30"
        style={{
          background: "radial-gradient(circle, rgba(230,126,34,0.03) 0%, transparent 60%)",
        }}
      />
    </section>
  );
}
