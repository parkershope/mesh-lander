"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, staggerChild } from "./useFadeUp";

const cardShadow =
  "0 0 0 1px rgba(0,0,0,0.03), 0 1px 2px rgba(0,0,0,0.04), 0 2px 4px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.02)";

export function ProblemCards() {
  return (
    <section className="py-20 lg:py-24 bg-[#f5f5f4]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.p
          {...fadeUp}
          className="text-[13px] font-medium text-gray-400 tracking-[0.1em] uppercase text-center mb-4"
        >
          The problem
        </motion.p>
        <motion.h2
          {...fadeUp}
          className="font-[var(--font-playfair)] text-[26px] lg:text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-gray-900 text-center mb-14 max-w-2xl mx-auto"
        >
          Advisors spend 30-40% of their time on work that doesn&apos;t grow
          their practice.
        </motion.h2>

        {/* Stat bar */}
        <motion.div
          {...fadeUp}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 mb-12"
        >
          {[
            ["11.5 hrs", "per week on admin"],
            ["45 min", "per meeting on notes"],
            ["$60K+", "paraplanner salary"],
            ["30-40%", "of time non-billable"],
          ].map(([stat, label], i) => (
            <div
              key={i}
              className="text-center py-5 px-4 bg-white rounded-xl border border-black/[0.06]"
              style={{ boxShadow: cardShadow }}
            >
              <span
                className="font-[var(--font-geist-mono)] text-[24px] lg:text-[28px] font-semibold text-gray-900 block leading-none"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {stat}
              </span>
              <span className="text-[12px] text-gray-400 mt-1.5 block">
                {label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Pain point cards */}
        <motion.div
          {...stagger}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6"
        >
          {/* Card 1 — with mini mock */}
          <motion.div
            {...staggerChild}
            className="bg-white rounded-xl border border-black/[0.06] overflow-hidden"
            style={{ boxShadow: cardShadow }}
          >
            <div className="p-6 lg:p-7">
              <h3 className="text-[16px] font-semibold leading-snug text-gray-900 mb-2">
                The 45-minute tax after every meeting
              </h3>
              <p className="text-[14px] text-gray-500 leading-[1.65]">
                You leave a client meeting and spend 45 minutes writing notes,
                updating your CRM, and drafting a follow-up email. Multiply that
                by 15 meetings a week.
              </p>
            </div>
            <div className="px-6 pb-5">
              <div className="bg-[#f8f8f7] rounded-lg border border-black/[0.04] p-3.5">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-5 h-1.5 rounded-full bg-gray-200" />
                  <div className="w-12 h-1.5 rounded-full bg-gray-200" />
                </div>
                <div className="space-y-1.5">
                  <div className="w-full h-1.5 rounded-full bg-gray-200" />
                  <div className="w-4/5 h-1.5 rounded-full bg-gray-200" />
                  <div className="w-3/5 h-1.5 rounded-full bg-gray-200" />
                </div>
                <div className="mt-3 flex gap-2">
                  <div className="w-16 h-5 rounded bg-gray-200" />
                  <div className="w-20 h-5 rounded bg-gray-200" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            {...staggerChild}
            className="bg-white rounded-xl border border-black/[0.06] overflow-hidden"
            style={{ boxShadow: cardShadow }}
          >
            <div className="p-6 lg:p-7">
              <h3 className="text-[16px] font-semibold leading-snug text-gray-900 mb-2">
                Documentation that&apos;s always behind
              </h3>
              <p className="text-[14px] text-gray-500 leading-[1.65]">
                Compliance flags get missed. Beneficiary changes go unlogged.
                Your documentation catches up to reality days later. If it
                catches up at all.
              </p>
            </div>
            <div className="px-6 pb-5">
              <div className="bg-[#f8f8f7] rounded-lg border border-black/[0.04] p-3.5 space-y-2">
                {["Roth conversion", "Beneficiary update", "Risk reassessment"].map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${i === 0 ? "bg-gray-400" : "bg-gray-200"}`} />
                      <span className="text-[12px] text-gray-500">{item}</span>
                    </div>
                    <span className="text-[10px] text-gray-300 font-[var(--font-geist-mono)]">
                      {i === 0 ? "logged" : "missed"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            {...staggerChild}
            className="bg-white rounded-xl border border-black/[0.06] overflow-hidden"
            style={{ boxShadow: cardShadow }}
          >
            <div className="p-6 lg:p-7">
              <h3 className="text-[16px] font-semibold leading-snug text-gray-900 mb-2">
                Nothing flows between your systems
              </h3>
              <p className="text-[14px] text-gray-500 leading-[1.65]">
                Tasks live in your head. Follow-ups depend on memory. Your CRM
                says one thing, your notes say another, and your client gets
                neither.
              </p>
            </div>
            <div className="px-6 pb-5">
              <div className="bg-[#f8f8f7] rounded-lg border border-black/[0.04] p-3.5">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[10px] text-gray-400 font-[var(--font-geist-mono)] tracking-wide uppercase">Notes</span>
                  <div className="w-4 h-px bg-gray-200" />
                  <span className="text-[10px] text-gray-400 font-[var(--font-geist-mono)] tracking-wide uppercase">CRM</span>
                  <div className="w-4 h-px bg-gray-200" />
                  <span className="text-[10px] text-gray-400 font-[var(--font-geist-mono)] tracking-wide uppercase">Email</span>
                </div>
                <div className="flex items-center justify-center py-2">
                  <span className="text-[11px] text-gray-300">disconnected</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
