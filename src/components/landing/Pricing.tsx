"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, staggerChild } from "./useFadeUp";

const cardShadow =
  "0 0 0 1px rgba(0,0,0,0.03), 0 1px 2px rgba(0,0,0,0.04), 0 2px 4px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.02)";

export function Pricing() {
  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <motion.p
          {...fadeUp}
          className="text-[13px] font-medium text-gray-400 tracking-[0.1em] uppercase text-center mb-4"
        >
          Pricing
        </motion.p>
        <motion.h2
          {...fadeUp}
          className="font-[var(--font-playfair)] text-[26px] lg:text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-gray-900 text-center mb-12"
        >
          A paraplanner costs $60K. Mesh doesn&apos;t.
        </motion.h2>

        <motion.div
          {...stagger}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-3xl mx-auto"
        >
          {/* Before */}
          <motion.div
            {...staggerChild}
            className="bg-[#f8f8f7] rounded-xl border border-black/[0.06] p-7 lg:p-8"
            style={{ boxShadow: cardShadow }}
          >
            <span className="text-[11px] font-semibold text-gray-400 tracking-[0.1em] uppercase block mb-5">
              Traditional
            </span>
            <p
              className="font-[var(--font-geist-mono)] text-[32px] font-semibold text-gray-300 line-through leading-none mb-2"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              $60,000
            </p>
            <span className="text-[13px] text-gray-400 block mb-6">/year for a paraplanner</span>
            <div className="space-y-2.5">
              {["Salary + benefits", "Training time", "PTO coverage", "Turnover risk"].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-4 h-px bg-gray-300 flex-shrink-0" />
                  <span className="text-[13px] text-gray-400">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* After */}
          <motion.div
            {...staggerChild}
            className="bg-white rounded-xl border border-black/[0.08] p-7 lg:p-8"
            style={{ boxShadow: cardShadow }}
          >
            <span className="text-[11px] font-semibold text-gray-400 tracking-[0.1em] uppercase block mb-5">
              Mesh
            </span>
            <div className="flex items-baseline gap-1 mb-2">
              <span
                className="font-[var(--font-geist-mono)] text-[44px] font-semibold text-gray-900 leading-none"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                $197
              </span>
              <span className="text-[16px] text-gray-400">/mo</span>
            </div>
            <span className="text-[13px] text-gray-500 block mb-6">Same output, zero overhead</span>
            <div className="space-y-2.5">
              {["Meeting notes in minutes", "CRM sync with one click", "Follow-up emails drafted", "Compliance flags captured"].map((item, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <div className="w-3.5 h-3.5 rounded-full border border-emerald-200 flex items-center justify-center flex-shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  </div>
                  <span className="text-[13px] text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.p
          {...fadeUp}
          className="text-[13px] text-gray-400 text-center mt-8"
        >
          Founding member pricing. Locked in for early access members.
        </motion.p>
      </div>
    </section>
  );
}
