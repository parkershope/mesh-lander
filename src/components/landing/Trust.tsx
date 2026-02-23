"use client";

import { motion } from "framer-motion";
import { fadeUp } from "./useFadeUp";

export function Trust() {
  return (
    <section className="py-14 lg:py-16 bg-[#f5f5f4]">
      <motion.div
        {...fadeUp}
        className="max-w-5xl mx-auto px-6 lg:px-8"
      >
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
          <p className="text-[14px] font-medium text-gray-400 text-center">
            Built by a team that runs a wealth management firm
          </p>
          <span className="hidden md:block text-gray-300 mx-6" aria-hidden="true">
            /
          </span>
          <p className="text-[14px] font-medium text-gray-400 text-center">
            Designed for independent RIAs
          </p>
          <span className="hidden md:block text-gray-300 mx-6" aria-hidden="true">
            /
          </span>
          <p className="text-[14px] font-medium text-gray-400 text-center">
            Redtail integrated. Wealthbox in development.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
