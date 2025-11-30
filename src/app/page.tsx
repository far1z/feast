"use client";

/* ============================================
   FEAST - Landing Page

   A beautiful, cinematic landing page for
   an AI agent that manages all your groceries
   and food automatically.

   Design Philosophy:
   - Calm, magical, hyper-minimal
   - "Your life is handled" feeling
   - Luxury but accessible
   - Trustworthy, private, personal

   Inspired by: Apple, Linear, Framer
   ============================================ */

import { useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import PromiseSection from "@/components/PromiseSection";
import StorySection from "@/components/StorySection";
import UIPreviewSection from "@/components/UIPreviewSection";
import TrustSection from "@/components/TrustSection";
import FinalCTASection from "@/components/FinalCTASection";
import AIOrb from "@/components/AIOrb";

export default function Home() {
  // Smooth scroll behavior enhancement
  useEffect(() => {
    // Add smooth scroll behavior to the document
    document.documentElement.style.scrollBehavior = "smooth";

    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <main className="relative bg-[#FAFAF8] min-h-screen">
      {/*
        Hero Section
        High emotional impact opening with floating grocery items,
        AI glow effects, and magnetic CTA button
      */}
      <HeroSection />

      {/*
        The Promise Section
        "Never think about groceries again"
        Features staggered animated cards showing Feast's capabilities
      */}
      <PromiseSection />

      {/*
        A Day With Feast
        Story-driven horizontal scroll section showing
        how the AI agent handles real-life scenarios
      */}
      <StorySection />

      {/*
        UI Preview Section
        Abstract, floating UI pieces that suggest the product
        without detailed technical interfaces
      */}
      <UIPreviewSection />

      {/*
        Trust Section
        "Private. Personal. Yours."
        Privacy-first messaging with animated trust points
      */}
      <TrustSection />

      {/*
        Final CTA Section
        "Let life take care of itself"
        Powerful closing with AI aura and floating silhouettes
      */}
      <FinalCTASection />

      {/*
        AI Orb
        Floating conversational interface - click to chat with Feast
        Glowing, breathing orb that feels alive and interactive
      */}
      <AIOrb />
    </main>
  );
}
