"use client";

import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled past 400px (approx 1 viewport height)
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <button
      id="back-to-top-button"
      onClick={scrollToTop}
      aria-label="Scroll back to top of page"
      className="fixed bottom-6 right-6 z-30 p-3 rounded-full bg-brand-700 hover:bg-brand-600 text-white shadow-elevated border border-brand-500/30 transition-all transform hover:-translate-y-1 active:translate-y-0 animate-fade-in flex items-center justify-center min-w-[44px] min-h-[44px]"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
