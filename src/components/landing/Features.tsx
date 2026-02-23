"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, staggerChild } from "./useFadeUp";

const cardShadow =
  "0 0 0 1px rgba(0,0,0,0.03), 0 1px 2px rgba(0,0,0,0.04), 0 2px 4px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.02)";
const cardShadowHover =
  "0 0 0 1px rgba(0,0,0,0.04), 0 2px 4px rgba(0,0,0,0.06), 0 4px 8px rgba(0,0,0,0.05), 0 8px 16px rgba(0,0,0,0.04)";

export function Features() {
  return (
    <section className="py-20 lg:py-24 bg-[#fafafa]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.p
          {...fadeUp}
          className="text-[13px] font-medium text-gray-400 tracking-[0.1em] uppercase text-center mb-4"
        >
          Capabilities
        </motion.p>
        <motion.h2
          {...fadeUp}
          className="font-[var(--font-playfair)] text-[26px] lg:text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-gray-900 text-center mb-14"
        >
          Built for how advisors actually work.
        </motion.h2>

        <motion.div {...stagger} className="space-y-5 lg:space-y-6">
          {/* Hero feature — compliance with mock UI */}
          <motion.div
            {...staggerChild}
            className="bg-white rounded-xl border border-black/[0.06] overflow-hidden transition-all duration-200 cursor-default"
            style={{ boxShadow: cardShadow }}
            whileHover={{ y: -2, boxShadow: cardShadowHover, transition: { duration: 0.2 } }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-7 lg:p-10">
                <span className="text-[11px] font-semibold text-gray-400 tracking-[0.1em] uppercase block mb-4">
                  Compliance
                </span>
                <h3 className="text-[20px] lg:text-[22px] font-semibold leading-[1.2] text-gray-900 mb-3">
                  Compliance-first documentation
                </h3>
                <p className="text-[15px] text-gray-500 leading-[1.7]">
                  Every note includes compliance flags, risk mentions, and
                  suitability language. Designed for the regulatory reality you
                  live in.
                </p>
              </div>
              <div className="hidden md:block bg-[#f8f8f7] border-l border-black/[0.04] p-7 lg:p-8">
                <div className="space-y-3">
                  {[
                    ["Suitability", "Roth conversion discussed. Income and tax bracket documented."],
                    ["Risk", "Client expressed concern about market volatility. Noted."],
                    ["Beneficiary", "Change requested: spouse to children. Flagged for processing."],
                  ].map(([tag, text], i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="text-[10px] font-semibold text-gray-400 tracking-wide uppercase mt-0.5 flex-shrink-0 w-16">
                        {tag}
                      </span>
                      <span className="text-[12px] text-gray-600 leading-[1.5]">{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Row 2: Voice + Redtail */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            <motion.div
              {...staggerChild}
              className="bg-white rounded-xl border border-black/[0.06] overflow-hidden transition-all duration-200 cursor-default"
              style={{ boxShadow: cardShadow }}
              whileHover={{ y: -2, boxShadow: cardShadowHover, transition: { duration: 0.2 } }}
            >
              <div className="p-7 lg:p-8">
                <span className="text-[11px] font-semibold text-gray-400 tracking-[0.1em] uppercase block mb-4">
                  Voice
                </span>
                <h3 className="text-[17px] font-semibold leading-snug text-gray-900 mb-2">
                  Your voice, your format
                </h3>
                <p className="text-[14px] text-gray-500 leading-[1.65] mb-5">
                  Mesh learns how you write notes. Your structure. Your language.
                </p>
              </div>
              <div className="px-7 lg:px-8 pb-6">
                <div className="bg-[#f8f8f7] rounded-lg border border-black/[0.04] p-3.5">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center">
                      <span className="text-[8px] text-gray-500 font-medium">You</span>
                    </div>
                    <span className="text-[11px] text-gray-400">Your note style</span>
                  </div>
                  <p className="text-[11px] text-gray-600 leading-[1.6] italic">
                    &ldquo;Met with Bob and Linda re: retirement planning. Key takeaway: want to accelerate timeline by 2 years. Need to model Social Security at 62 vs 65...&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              {...staggerChild}
              className="bg-white rounded-xl border border-black/[0.06] overflow-hidden transition-all duration-200 cursor-default"
              style={{ boxShadow: cardShadow }}
              whileHover={{ y: -2, boxShadow: cardShadowHover, transition: { duration: 0.2 } }}
            >
              <div className="p-7 lg:p-8">
                <span className="text-[11px] font-semibold text-gray-400 tracking-[0.1em] uppercase block mb-4">
                  Redtail
                </span>
                <h3 className="text-[17px] font-semibold leading-snug text-gray-900 mb-2">
                  Redtail CRM integration
                </h3>
                <p className="text-[14px] text-gray-500 leading-[1.65] mb-5">
                  One-click sync for notes, tasks, and contact updates. Wealthbox coming soon.
                </p>
              </div>
              <div className="px-7 lg:px-8 pb-6">
                <div className="bg-[#f8f8f7] rounded-lg border border-black/[0.04] p-3.5">
                  <div className="space-y-2">
                    {[
                      ["Activity Note", "created"],
                      ["3 Tasks", "assigned"],
                      ["Contact Record", "updated"],
                    ].map(([item, status], i) => (
                      <div key={i} className="flex items-center justify-between">
                        <span className="text-[12px] text-gray-600">{item}</span>
                        <span className="text-[10px] text-gray-400 font-[var(--font-geist-mono)]">{status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Row 3: Email + Extraction + Workflow */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            <motion.div
              {...staggerChild}
              className="bg-white rounded-xl border border-black/[0.06] p-7 lg:p-8 transition-all duration-200 cursor-default"
              style={{ boxShadow: cardShadow }}
              whileHover={{ y: -2, boxShadow: cardShadowHover, transition: { duration: 0.2 } }}
            >
              <span className="text-[11px] font-semibold text-gray-400 tracking-[0.1em] uppercase block mb-4">
                Email
              </span>
              <h3 className="text-[16px] font-semibold leading-snug text-gray-900 mb-2">
                Automatic follow-up emails
              </h3>
              <p className="text-[14px] text-gray-500 leading-[1.65]">
                Professional recap emails drafted and ready in minutes. Review, edit, send.
              </p>
            </motion.div>

            <motion.div
              {...staggerChild}
              className="bg-white rounded-xl border border-black/[0.06] p-7 lg:p-8 transition-all duration-200 cursor-default"
              style={{ boxShadow: cardShadow }}
              whileHover={{ y: -2, boxShadow: cardShadowHover, transition: { duration: 0.2 } }}
            >
              <span className="text-[11px] font-semibold text-gray-400 tracking-[0.1em] uppercase block mb-4">
                Extraction
              </span>
              <h3 className="text-[16px] font-semibold leading-snug text-gray-900 mb-2">
                Action item extraction
              </h3>
              <p className="text-[14px] text-gray-500 leading-[1.65]">
                Every decision, to-do, and commitment pulled from the conversation. Nothing falls through.
              </p>
            </motion.div>

            <motion.div
              {...staggerChild}
              className="bg-white rounded-xl border border-black/[0.06] p-7 lg:p-8 transition-all duration-200 cursor-default"
              style={{ boxShadow: cardShadow }}
              whileHover={{ y: -2, boxShadow: cardShadowHover, transition: { duration: 0.2 } }}
            >
              <span className="text-[11px] font-semibold text-gray-400 tracking-[0.1em] uppercase block mb-4">
                Workflow
              </span>
              <h3 className="text-[16px] font-semibold leading-snug text-gray-900 mb-2">
                Zero behavior change
              </h3>
              <p className="text-[14px] text-gray-500 leading-[1.65]">
                Works with your existing meetings, CRM, and workflow. No new systems to learn.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
