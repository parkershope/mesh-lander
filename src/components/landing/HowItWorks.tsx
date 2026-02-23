"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, staggerChild } from "./useFadeUp";

const cardShadow =
  "0 0 0 1px rgba(0,0,0,0.03), 0 1px 2px rgba(0,0,0,0.04), 0 2px 4px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.02)";

export function HowItWorks() {
  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.p
          {...fadeUp}
          className="text-[13px] font-medium text-gray-400 tracking-[0.1em] uppercase mb-4"
        >
          How it works
        </motion.p>
        <motion.h2
          {...fadeUp}
          className="font-[var(--font-playfair)] text-[26px] lg:text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-gray-900 mb-14 lg:mb-16"
        >
          From meeting to done.
          <br />
          Without touching a thing.
        </motion.h2>

        <motion.div {...stagger} className="space-y-6 lg:space-y-8">
          {/* Step 1 — full width with mock */}
          <motion.div
            {...staggerChild}
            className="bg-[#fafafa] rounded-xl border border-black/[0.06] overflow-hidden"
            style={{ boxShadow: cardShadow }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr]">
              <div className="p-7 lg:p-10 flex flex-col justify-center">
                <span className="font-[var(--font-geist-mono)] text-[13px] font-medium text-gray-400 mb-3 block" style={{ fontVariantNumeric: "tabular-nums" }}>01</span>
                <h3 className="text-[20px] font-semibold leading-[1.25] text-gray-900 mb-2">
                  You take the meeting.
                </h3>
                <p className="text-[15px] text-gray-500 leading-[1.7]">
                  Focus on your client. Mesh listens and understands. Decisions made, risks discussed, action items committed, life updates shared.
                </p>
              </div>
              <div className="hidden lg:flex items-center justify-center p-8 border-l border-black/[0.04] bg-[#f5f5f4]">
                {/* Mock transcript visualization */}
                <div className="w-full max-w-sm space-y-2.5">
                  {[
                    ["Advisor", "Let\u2019s talk about moving up your retirement to 63."],
                    ["Client", "I\u2019m worried about healthcare before Medicare."],
                    ["Advisor", "We should model the ACA options. Let me run those numbers."],
                  ].map(([speaker, text], i) => (
                    <div key={i} className={`flex gap-3 ${speaker === "Client" ? "flex-row-reverse" : ""}`}>
                      <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-medium ${speaker === "Client" ? "bg-gray-200 text-gray-500" : "bg-gray-900/[0.06] text-gray-600"}`}>
                        {speaker === "Client" ? "C" : "A"}
                      </div>
                      <div className={`rounded-lg px-3.5 py-2 max-w-[240px] ${speaker === "Client" ? "bg-white border border-black/[0.06]" : "bg-white border border-black/[0.06]"}`}>
                        <span className="text-[12px] text-gray-600 leading-[1.5]">{text}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Step 2 & 3 — side by side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <motion.div
              {...staggerChild}
              className="bg-[#fafafa] rounded-xl border border-black/[0.06] overflow-hidden"
              style={{ boxShadow: cardShadow }}
            >
              <div className="p-7 lg:p-8">
                <span className="font-[var(--font-geist-mono)] text-[13px] font-medium text-gray-400 mb-3 block" style={{ fontVariantNumeric: "tabular-nums" }}>02</span>
                <h3 className="text-[18px] font-semibold leading-[1.25] text-gray-900 mb-2">
                  Notes write themselves.
                </h3>
                <p className="text-[14px] text-gray-500 leading-[1.65] mb-5">
                  Structured, compliance-ready meeting summaries in your voice. Not a transcript. Real notes.
                </p>
              </div>
              <div className="px-7 lg:px-8 pb-6">
                <div className="bg-white rounded-lg border border-black/[0.06] p-4">
                  <div className="space-y-2.5">
                    <div>
                      <span className="text-[10px] font-semibold text-gray-400 tracking-[0.08em] uppercase">Summary</span>
                      <div className="mt-1 space-y-1">
                        <div className="w-full h-1.5 rounded-full bg-gray-100" />
                        <div className="w-5/6 h-1.5 rounded-full bg-gray-100" />
                      </div>
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold text-gray-400 tracking-[0.08em] uppercase">Action Items</span>
                      <div className="mt-1 space-y-1">
                        <div className="flex items-center gap-1.5">
                          <div className="w-2.5 h-2.5 rounded border border-gray-200 flex-shrink-0" />
                          <div className="w-4/5 h-1.5 rounded-full bg-gray-100" />
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-2.5 h-2.5 rounded border border-gray-200 flex-shrink-0" />
                          <div className="w-3/5 h-1.5 rounded-full bg-gray-100" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              {...staggerChild}
              className="bg-[#fafafa] rounded-xl border border-black/[0.06] overflow-hidden"
              style={{ boxShadow: cardShadow }}
            >
              <div className="p-7 lg:p-8">
                <span className="font-[var(--font-geist-mono)] text-[13px] font-medium text-gray-400 mb-3 block" style={{ fontVariantNumeric: "tabular-nums" }}>03</span>
                <h3 className="text-[18px] font-semibold leading-[1.25] text-gray-900 mb-2">
                  Your CRM updates.
                </h3>
                <p className="text-[14px] text-gray-500 leading-[1.65] mb-5">
                  Notes, tasks, and contact records push directly to Redtail with one click. Wealthbox coming soon.
                </p>
              </div>
              <div className="px-7 lg:px-8 pb-6">
                <div className="bg-white rounded-lg border border-black/[0.06] p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[11px] font-semibold text-gray-900 px-2 py-0.5 rounded bg-gray-900/[0.04]">Redtail</span>
                    <span className="text-[10px] text-gray-400">&larr; syncing</span>
                  </div>
                  <div className="space-y-2">
                    {["Contact updated", "3 tasks created", "Meeting note added"].map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full border border-emerald-200 flex items-center justify-center flex-shrink-0">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        </div>
                        <span className="text-[12px] text-gray-600">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Step 4 — email draft mock */}
          <motion.div
            {...staggerChild}
            className="bg-[#fafafa] rounded-xl border border-black/[0.06] overflow-hidden"
            style={{ boxShadow: cardShadow }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr]">
              <div className="p-7 lg:p-10 flex flex-col justify-center">
                <span className="font-[var(--font-geist-mono)] text-[13px] font-medium text-gray-400 mb-3 block" style={{ fontVariantNumeric: "tabular-nums" }}>04</span>
                <h3 className="text-[20px] font-semibold leading-[1.25] text-gray-900 mb-2">
                  Clients get follow-up.
                </h3>
                <p className="text-[15px] text-gray-500 leading-[1.7]">
                  A professional recap email drafted in your tone. What was discussed, what was decided, and what happens next. Ready to review and send.
                </p>
              </div>
              <div className="hidden lg:flex items-center justify-center p-8 border-l border-black/[0.04] bg-[#f5f5f4]">
                <div className="w-full max-w-sm bg-white rounded-lg border border-black/[0.06] p-4">
                  <div className="space-y-2.5 mb-3.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-400 w-8 flex-shrink-0">To:</span>
                      <span className="text-[12px] text-gray-600">robert.johnson@email.com</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-400 w-8 flex-shrink-0">Subj:</span>
                      <span className="text-[12px] text-gray-700 font-medium">Meeting recap, Feb 21</span>
                    </div>
                  </div>
                  <div className="border-t border-black/[0.04] pt-3">
                    <div className="space-y-1.5">
                      <div className="w-full h-1.5 rounded-full bg-gray-100" />
                      <div className="w-full h-1.5 rounded-full bg-gray-100" />
                      <div className="w-4/5 h-1.5 rounded-full bg-gray-100" />
                      <div className="h-2" />
                      <div className="w-full h-1.5 rounded-full bg-gray-100" />
                      <div className="w-3/4 h-1.5 rounded-full bg-gray-100" />
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <span className="text-[11px] font-medium text-white bg-gray-900 px-3 py-1 rounded-md cursor-default">
                      Review &amp; Send
                    </span>
                    <span className="text-[11px] font-medium text-gray-500 px-3 py-1 rounded-md bg-gray-900/[0.03] cursor-default">
                      Edit
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
