"use client";

import { motion } from "framer-motion";
import { EmailForm } from "./EmailForm";
import { stagger, staggerChild } from "./useFadeUp";

export function FinalCTA() {
  return (
    <section id="early-access" className="py-24 lg:py-32 bg-[#f5f5f4]">
      <motion.div
        {...stagger}
        className="max-w-3xl mx-auto px-6 lg:px-8 text-center"
      >
        <motion.h2
          {...staggerChild}
          className="font-[var(--font-playfair)] text-[28px] lg:text-[42px] font-semibold leading-[1.12] tracking-[-0.02em] text-gray-900 mb-5"
        >
          Stop doing work your AI
          <br className="hidden lg:block" />
          {" "}paraplanner should handle.
        </motion.h2>

        <motion.p
          {...staggerChild}
          className="text-[16px] text-gray-500 leading-[1.7] mb-10 max-w-md mx-auto"
        >
          Join the waitlist. Lock in founding member pricing. Be first when we
          launch.
        </motion.p>

        <motion.div {...staggerChild} className="flex justify-center">
          <EmailForm />
        </motion.div>
      </motion.div>
    </section>
  );
}
