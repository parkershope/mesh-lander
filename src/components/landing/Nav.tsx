"use client";

import { useEffect, useState } from "react";
import { MeshLogo } from "./MeshLogo";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 16);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      data-scrolled={scrolled}
      className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-6 lg:px-8 transition-all duration-200 border-b border-transparent data-[scrolled=true]:bg-[#fafafa]/80 data-[scrolled=true]:backdrop-blur-lg data-[scrolled=true]:border-black/[0.06]"
    >
      <div className="flex items-center gap-1.5">
        <MeshLogo size={32} animated />
        <span
          className="text-[20px] font-normal text-[#111827] tracking-[-0.01em]"
          style={{ fontFamily: "Georgia, 'Playfair Display', serif" }}
        >
          Mesh
        </span>
      </div>
      <a
        href="#early-access"
        className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-[#5B4BA0] transition-all duration-150 hover:-translate-y-px"
      >
        Join Early Access &rarr;
      </a>
    </nav>
  );
}
