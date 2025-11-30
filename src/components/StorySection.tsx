"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";

/* ============================================
   A Day With Feast - Story Section
   Shows a flowing narrative as user scrolls
   Horizontal scroll with soft wipes and
   illustrations sliding into place
   ============================================ */

const stories = [
  {
    scene: "Scene 1",
    trigger: "You're low on breakfast foods.",
    action: "The agent quietly restocks.",
    description: "Before your morning alarm, Feast has already noticed and placed an order. Fresh eggs, milk, and your favorite bread arrive by noon.",
    visual: "🌅",
    color: "from-orange-50 to-amber-50",
  },
  {
    scene: "Scene 2",
    trigger: "You're busy today.",
    action: "It shifts your meal plan.",
    description: "Back-to-back meetings? Feast swaps tonight's elaborate recipe for something that takes 15 minutes. No questions asked.",
    visual: "⏰",
    color: "from-blue-50 to-indigo-50",
  },
  {
    scene: "Scene 3",
    trigger: "Hidden ingredients you avoid.",
    action: "It finds healthier alternatives.",
    description: "That sauce has seed oils and Red 40. Feast swapped it for a clean alternative that matches your preferences — no compromises.",
    visual: "🌿",
    color: "from-green-50 to-emerald-50",
  },
  {
    scene: "Scene 4",
    trigger: "Weekend dinner with friends.",
    action: "It plans a menu + orders ingredients.",
    description: "You mentioned having friends over. Feast suggests a dinner menu, confirms with you once, and handles everything else.",
    visual: "🍽",
    color: "from-purple-50 to-pink-50",
  },
];

// Individual story card
function StoryCard({
  story,
  index,
}: {
  story: typeof stories[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={cardRef}
      className="story-card flex-shrink-0 relative"
      initial={{ opacity: 0, x: 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      <div
        className={`h-full rounded-3xl p-8 md:p-10 bg-gradient-to-br ${story.color} border border-white/50`}
        style={{
          boxShadow: "0 4px 24px rgba(0, 0, 0, 0.03), 0 1px 2px rgba(0, 0, 0, 0.02)",
        }}
      >
        {/* Scene indicator */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-xs font-medium text-[#6B6B68] uppercase tracking-wider">
            {story.scene}
          </span>
          <div className="flex-1 h-px bg-[#1A1A18]/10" />
        </div>

        {/* Large visual icon */}
        <motion.div
          className="text-6xl mb-6"
          initial={{ scale: 0.8, rotate: -10 }}
          animate={isInView ? { scale: 1, rotate: 0 } : {}}
          transition={{
            delay: index * 0.15 + 0.3,
            type: "spring",
            stiffness: 200,
          }}
        >
          {story.visual}
        </motion.div>

        {/* Trigger text */}
        <p className="text-lg text-[#6B6B68] mb-2 italic">
          "{story.trigger}"
        </p>

        {/* Action - the magic */}
        <h3 className="text-2xl md:text-3xl font-semibold text-[#1A1A18] mb-4">
          {story.action}
        </h3>

        {/* Description */}
        <p className="text-[#6B6B68] leading-relaxed">
          {story.description}
        </p>

        {/* Subtle corner decoration */}
        <div className="absolute bottom-4 right-4 opacity-10">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <circle cx="30" cy="30" r="28" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

export default function StorySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-200px" });

  // Parallax effect for background
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundX = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-40 overflow-hidden"
    >
      {/* Section header */}
      <div className="max-w-4xl mx-auto text-center mb-16 px-6">
        <motion.p
          className="text-sm font-medium text-orange-500 uppercase tracking-wider mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          A Day With Feast
        </motion.p>

        <motion.h2
          className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Life happens.{" "}
          <span className="text-[#6B6B68]">Feast adapts.</span>
        </motion.h2>

        <motion.p
          className="text-xl text-[#6B6B68] max-w-xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          See how your AI agent handles the unexpected, so you don't have to.
        </motion.p>
      </div>

      {/* Horizontal scrolling cards */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#FAFAF8] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#FAFAF8] to-transparent z-10 pointer-events-none" />

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto px-8 md:px-20 pb-4 scrollbar-hide"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {/* Spacer for centering first card */}
          <div className="flex-shrink-0 w-4 md:w-20" />

          {stories.map((story, index) => (
            <StoryCard key={index} story={story} index={index} />
          ))}

          {/* Spacer for centering last card */}
          <div className="flex-shrink-0 w-4 md:w-20" />
        </div>

        {/* Scroll hint */}
        <motion.div
          className="flex justify-center mt-8 gap-2"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        >
          <span className="text-sm text-[#6B6B68]">Scroll to explore</span>
          <motion.span
            animate={{ x: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            →
          </motion.span>
        </motion.div>
      </div>

      {/* Floating background decoration */}
      <motion.div
        className="absolute top-20 left-10 w-64 h-64 rounded-full pointer-events-none opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(230,126,34,0.1) 0%, transparent 70%)",
          x: backgroundX,
        }}
      />
    </section>
  );
}
