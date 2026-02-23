"use client";

const ease = [0.25, 1, 0.5, 1] as const;

export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: ease as unknown as [number, number, number, number] },
  viewport: { once: true, margin: "-80px" },
};

export const stagger = {
  initial: "initial" as const,
  whileInView: "visible" as const,
  viewport: { once: true, margin: "-80px" },
  variants: {
    initial: {},
    visible: {
      transition: { staggerChildren: 0.1 },
    },
  },
};

export const staggerChild = {
  variants: {
    initial: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] },
    },
  },
};
