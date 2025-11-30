"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/* ============================================
   UI Preview Section
   Abstract, floating UI pieces that suggest
   the product's capabilities without showing
   detailed technical interfaces
   ============================================ */

// Mock UI components that float and assemble
const WeeklyPlanCard = ({ delay = 0 }: { delay?: number }) => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const meals = [
    "Avocado Toast",
    "Pasta Primavera",
    "Thai Curry",
    "Salmon Bowl",
    "Taco Night",
    "Brunch Spread",
    "Slow Roast",
  ];

  return (
    <motion.div
      className="ui-piece bg-white rounded-2xl p-6 w-80"
      initial={{ opacity: 0, y: 40, rotate: -3 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
    >
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold text-[#1A1A18]">This Week</h4>
        <span className="text-xs text-[#6B6B68] bg-orange-50 px-2 py-1 rounded-full">
          Auto-planned
        </span>
      </div>
      <div className="space-y-2">
        {days.slice(0, 5).map((day, i) => (
          <motion.div
            key={day}
            className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: delay + 0.1 * i }}
          >
            <span className="text-sm text-[#6B6B68] w-12">{day}</span>
            <span className="text-sm text-[#1A1A18] flex-1">{meals[i]}</span>
            <div className="w-2 h-2 rounded-full bg-green-400" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const CartCard = ({ delay = 0 }: { delay?: number }) => {
  const items = [
    { name: "Organic Eggs", qty: "1 dozen", price: "$6.99" },
    { name: "Sourdough Bread", qty: "1 loaf", price: "$5.49" },
    { name: "Fresh Salmon", qty: "1 lb", price: "$12.99" },
    { name: "Avocados", qty: "4 pack", price: "$4.99" },
  ];

  return (
    <motion.div
      className="ui-piece bg-white rounded-2xl p-6 w-72"
      initial={{ opacity: 0, y: 40, rotate: 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
          <span className="text-lg">🛒</span>
        </div>
        <div>
          <h4 className="font-semibold text-[#1A1A18] text-sm">Weekly Cart</h4>
          <p className="text-xs text-[#6B6B68]">12 items</p>
        </div>
      </div>
      <div className="space-y-3">
        {items.map((item, i) => (
          <motion.div
            key={item.name}
            className="flex items-center justify-between"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: delay + 0.1 * i }}
          >
            <div>
              <p className="text-sm text-[#1A1A18]">{item.name}</p>
              <p className="text-xs text-[#6B6B68]">{item.qty}</p>
            </div>
            <span className="text-sm font-medium text-[#1A1A18]">{item.price}</span>
          </motion.div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <span className="text-sm text-[#6B6B68]">Estimated Total</span>
          <span className="font-semibold text-[#1A1A18]">$47.82</span>
        </div>
      </div>
    </motion.div>
  );
};

const OrderConfirmCard = ({ delay = 0 }: { delay?: number }) => {
  return (
    <motion.div
      className="ui-piece bg-white rounded-2xl p-6 w-64"
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      <motion.div
        className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: delay + 0.2, type: "spring", stiffness: 200 }}
      >
        <motion.span
          className="text-2xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: delay + 0.4 }}
        >
          ✓
        </motion.span>
      </motion.div>
      <h4 className="font-semibold text-[#1A1A18] text-center mb-1">Order Placed</h4>
      <p className="text-sm text-[#6B6B68] text-center mb-4">Arriving Thursday, 2-4pm</p>
      <div className="flex items-center justify-center gap-1">
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className={`h-1 rounded-full ${i <= 1 ? "bg-green-400 w-8" : "bg-gray-200 w-8"}`}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: delay + 0.3 + i * 0.1 }}
          />
        ))}
      </div>
    </motion.div>
  );
};

const PreferencesCard = ({ delay = 0 }: { delay?: number }) => {
  const prefs = [
    { label: "Vegetarian Mondays", active: true },
    { label: "Low-carb options", active: true },
    { label: "Prefer organic", active: false },
    { label: "Budget mode", active: true },
  ];

  return (
    <motion.div
      className="ui-piece bg-white rounded-2xl p-6 w-64"
      initial={{ opacity: 0, y: 40, rotate: -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
    >
      <h4 className="font-semibold text-[#1A1A18] mb-4 flex items-center gap-2">
        <span className="text-lg">⚙️</span>
        Your Preferences
      </h4>
      <div className="space-y-3">
        {prefs.map((pref, i) => (
          <motion.div
            key={pref.label}
            className="flex items-center justify-between"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: delay + 0.1 * i }}
          >
            <span className="text-sm text-[#1A1A18]">{pref.label}</span>
            <div
              className={`w-8 h-5 rounded-full relative transition-colors ${
                pref.active ? "bg-orange-400" : "bg-gray-200"
              }`}
            >
              <div
                className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                  pref.active ? "translate-x-3.5" : "translate-x-0.5"
                }`}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default function UIPreviewSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Subtle parallax for floating elements
  const y1 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const y3 = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [-3, 3]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [2, -2]);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-48 overflow-hidden"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background: "linear-gradient(180deg, transparent 0%, rgba(230,126,34,0.03) 50%, transparent 100%)",
        }}
      />

      {/* Section header */}
      <div className="max-w-4xl mx-auto text-center mb-20 px-6 relative z-10">
        <motion.p
          className="text-sm font-medium text-orange-500 uppercase tracking-wider mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          The Experience
        </motion.p>

        <motion.h2
          className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          AI pieces assembling{" "}
          <span className="gradient-text">your life.</span>
        </motion.h2>

        <motion.p
          className="text-xl text-[#6B6B68] max-w-xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Everything works together, automatically. You just live your life.
        </motion.p>
      </div>

      {/* Floating UI pieces */}
      <div className="relative max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
          {/* Weekly plan - left */}
          <motion.div style={{ y: y1, rotate: rotate1 }} className="hidden lg:block">
            <WeeklyPlanCard delay={0.2} />
          </motion.div>

          {/* Center column */}
          <div className="flex flex-col gap-6">
            <motion.div style={{ y: y2 }}>
              <CartCard delay={0.3} />
            </motion.div>
            <motion.div style={{ y: y3, rotate: rotate2 }}>
              <OrderConfirmCard delay={0.5} />
            </motion.div>
          </div>

          {/* Right side - stacked */}
          <div className="flex flex-col gap-6">
            <motion.div style={{ y: y1 }} className="hidden md:block">
              <PreferencesCard delay={0.4} />
            </motion.div>
            <motion.div style={{ y: y2 }} className="lg:hidden">
              <WeeklyPlanCard delay={0.2} />
            </motion.div>
          </div>
        </div>

        {/* Connection lines between cards (decorative) */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-10 hidden lg:block"
          style={{ zIndex: -1 }}
        >
          <motion.path
            d="M200,200 Q400,150 500,300"
            stroke="#E67E22"
            strokeWidth="1"
            fill="none"
            strokeDasharray="5,5"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 0.5 }}
          />
        </svg>
      </div>

      {/* Mobile view - show all cards in a simpler layout */}
      <div className="md:hidden mt-8 px-6 space-y-6">
        <PreferencesCard delay={0.4} />
      </div>

      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(230,126,34,0.05) 0%, transparent 60%)",
        }}
      />
    </section>
  );
}
