"use client";

import { motion } from "framer-motion";
import { EmailForm } from "./EmailForm";
import { stagger, staggerChild } from "./useFadeUp";

export function Hero() {
  return (
    <section className="pt-32 lg:pt-40 pb-20 lg:pb-24 bg-[#fafafa]">
      <motion.div
        {...stagger}
        className="max-w-6xl mx-auto px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — copy */}
          <div>
            <motion.p
              {...staggerChild}
              className="text-[13px] font-medium text-gray-400 tracking-[0.1em] uppercase mb-6"
            >
              For Independent Financial Advisors
            </motion.p>

            <motion.h1
              {...staggerChild}
              className="font-[var(--font-playfair)] text-[38px] lg:text-[56px] font-bold leading-[1.06] tracking-[-0.03em] text-gray-900 mb-6"
            >
              Your AI paraplanner.
              <br />
              A fraction of the cost.
            </motion.h1>

            <motion.p
              {...staggerChild}
              className="text-[17px] text-gray-500 leading-[1.7] max-w-[480px] mb-8"
            >
              Mesh turns every client meeting into structured notes, action
              items, compliance flags, and follow-up emails. Ready for your CRM
              in minutes, not hours.
            </motion.p>

            <motion.div {...staggerChild}>
              <div className="w-12 h-px bg-black/[0.06] mb-7" />
            </motion.div>

            <motion.div {...staggerChild} className="mb-4">
              <EmailForm />
            </motion.div>

            <motion.p
              {...staggerChild}
              className="text-[13px] text-gray-400 mt-4"
            >
              Built by a team that runs a wealth management firm.
            </motion.p>
          </div>

          {/* Right — mock meeting output UI */}
          <motion.div {...staggerChild} className="hidden lg:block">
            <MockMeetingOutput />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function MockMeetingOutput() {
  return (
    <div className="bg-white rounded-xl border border-black/[0.06] shadow-[0_0_0_1px_rgba(0,0,0,0.03),0_2px_4px_rgba(0,0,0,0.04),0_4px_8px_rgba(0,0,0,0.03),0_8px_16px_rgba(0,0,0,0.02)] overflow-hidden">
      {/* Title bar */}
      <div className="px-5 py-3.5 border-b border-black/[0.06] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-2 h-2 rounded-full bg-gray-300" />
          <span className="text-[13px] font-medium text-gray-900">
            Johnson Family Review
          </span>
        </div>
        <span className="text-[11px] text-gray-400 font-[var(--font-geist-mono)]">
          Feb 21, 2026
        </span>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        {/* Summary */}
        <div>
          <p className="text-[11px] font-semibold text-gray-400 tracking-[0.08em] uppercase mb-1.5">
            Summary
          </p>
          <p className="text-[13px] text-gray-600 leading-[1.6]">
            Reviewed retirement timeline. Targeting age 63 instead of 65. Discussed Roth conversion strategy for 2026. Client concerned about healthcare costs in early retirement.
          </p>
        </div>

        {/* Action Items */}
        <div>
          <p className="text-[11px] font-semibold text-gray-400 tracking-[0.08em] uppercase mb-1.5">
            Action Items
          </p>
          <div className="space-y-1.5">
            {[
              ["Model early retirement at 63", "Due Mar 3"],
              ["Run Roth conversion scenarios", "Due Mar 7"],
              ["Research ACA marketplace plans", "Due Mar 10"],
            ].map(([task, due], i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded border border-black/[0.12] flex-shrink-0" />
                  <span className="text-[13px] text-gray-700">{task}</span>
                </div>
                <span className="text-[11px] text-gray-400 font-[var(--font-geist-mono)] flex-shrink-0 ml-3">
                  {due}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance Flags */}
        <div>
          <p className="text-[11px] font-semibold text-gray-400 tracking-[0.08em] uppercase mb-1.5">
            Compliance Flags
          </p>
          <div className="space-y-1.5">
            {[
              "Roth conversion discussed, suitability documented",
              "Risk tolerance change noted, update required",
            ].map((flag, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
                <span className="text-[13px] text-gray-600">{flag}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer actions */}
        <div className="pt-3 border-t border-black/[0.04] flex items-center gap-3">
          <span className="text-[12px] font-medium text-gray-900 px-3 py-1.5 rounded-md bg-gray-900/[0.04] cursor-default">
            Push to Redtail
          </span>
          <span className="text-[12px] font-medium text-gray-500 px-3 py-1.5 rounded-md bg-gray-900/[0.03] cursor-default">
            Draft Follow-up
          </span>
          <span className="text-[12px] font-medium text-gray-500 px-3 py-1.5 rounded-md bg-gray-900/[0.03] cursor-default">
            Edit Notes
          </span>
        </div>
      </div>
    </div>
  );
}
