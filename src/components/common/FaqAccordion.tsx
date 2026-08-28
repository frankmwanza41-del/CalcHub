"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
  allowMultiple?: boolean;
}

export function FaqAccordion({ items, allowMultiple = false }: FaqAccordionProps) {
  // Store open items by index
  const [openIndexes, setOpenIndexes] = useState<number[]>([0]); // first open by default

  const toggleIndex = (index: number) => {
    if (allowMultiple) {
      setOpenIndexes((prev) =>
        prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
      );
    } else {
      setOpenIndexes((prev) => (prev.includes(index) ? [] : [index]));
    }
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {items.map((item, index) => {
        const isOpen = openIndexes.includes(index);
        const faqId = `faq-item-${index}`;
        const answerId = `faq-answer-${index}`;

        return (
          <div
            key={index}
            className={cn(
              "rounded-2xl border transition-all duration-200 overflow-hidden bg-white shadow-xs",
              isOpen ? "border-brand-300 ring-1 ring-brand-100 shadow-card" : "border-slate-200 hover:border-slate-300"
            )}
          >
            <button
              id={faqId}
              type="button"
              onClick={() => toggleIndex(index)}
              aria-expanded={isOpen}
              aria-controls={answerId}
              className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base hover:text-brand-700 transition-colors cursor-pointer min-h-[48px]"
            >
              <span className="font-heading">{item.question}</span>
              <div
                className={cn(
                  "p-1.5 rounded-lg bg-slate-100 text-slate-600 transition-transform duration-200 shrink-0",
                  isOpen && "rotate-180 bg-brand-50 text-brand-700"
                )}
              >
                <ChevronDown className="w-4 h-4" />
              </div>
            </button>

            {isOpen && (
              <div
                id={answerId}
                role="region"
                aria-labelledby={faqId}
                className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 animate-slide-up"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
