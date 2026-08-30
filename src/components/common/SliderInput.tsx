"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface SliderInputProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
  min: number;
  max: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  presets?: { label: string; value: number }[];
  helpText?: string;
  className?: string;
}

export function SliderInput({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  prefix,
  suffix,
  presets,
  helpText,
  className,
}: SliderInputProps) {
  const [textValue, setTextValue] = useState<string>(value.toString());

  useEffect(() => {
    setTextValue(value.toString());
  }, [value]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value;
    setTextValue(rawVal);
    const parsed = parseFloat(rawVal);
    if (!isNaN(parsed) && isFinite(parsed)) {
      onChange(parsed);
    }
  };

  const handleBlur = () => {
    const parsed = parseFloat(textValue);
    if (isNaN(parsed) || !isFinite(parsed)) {
      onChange(min);
      setTextValue(min.toString());
    } else {
      const clamped = Math.min(Math.max(parsed, min), max);
      onChange(clamped);
      setTextValue(clamped.toString());
    }
  };

  return (
    <div className={cn("flex flex-col gap-2.5 p-4 rounded-xl bg-slate-50 border border-slate-200/80 transition-colors focus-within:border-brand-500 focus-within:bg-white slider-input-container", className)}>
      {/* Label + number input — stacks on very narrow screens, side-by-side on sm+ */}
      <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between gap-2">
        <label className="text-sm font-semibold text-slate-800 flex items-center gap-1.5 print:text-xs print:font-medium leading-snug">
          {label}
        </label>
        <div className="relative flex items-center shrink-0">
          {prefix && (
            <span className="absolute left-3 print:static print:mr-0.5 text-slate-400 print:text-slate-900 font-mono text-sm print:text-xs font-medium select-none pointer-events-none z-10">
              {prefix}
            </span>
          )}
          <input
            type="number"
            value={textValue}
            onChange={handleInputChange}
            onBlur={handleBlur}
            min={min}
            max={max}
            step={step}
            className={cn(
              "w-full min-w-[7rem] max-w-[11rem] sm:w-44 py-2 min-h-[44px] rounded-lg border border-slate-300 bg-white font-mono text-right font-bold text-slate-900 text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all",
              prefix ? "pl-8 pr-3" : suffix ? "pl-3 pr-8" : "px-3"
            )}
          />
          {suffix && (
            <span className="absolute right-3 print:static print:ml-1 text-slate-500 print:text-slate-900 font-sans text-xs print:text-xs font-semibold select-none pointer-events-none">
              {suffix}
            </span>
          )}
        </div>
      </div>

      {/* Slider range */}
      <div className="flex items-center gap-3 hide-on-print no-print">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600 hover:accent-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-400"
        />
      </div>

      {/* Presets and Range labels */}
      <div className="flex items-center justify-between text-xs text-slate-500 font-medium slider-presets hide-on-print no-print gap-2">
        <span className="shrink-0">
          {prefix}{min.toLocaleString()}{suffix}
        </span>
        {presets && presets.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto py-0.5 flex-wrap justify-center">
            {presets.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onChange(p.value)}
                className={cn(
                  "px-2.5 py-1.5 min-h-[36px] rounded-md text-[11px] font-semibold transition-all select-none border touch-manipulation",
                  value === p.value
                    ? "bg-brand-600 text-white border-brand-600 shadow-sm"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
        )}
        <span className="shrink-0">
          {prefix}{max.toLocaleString()}{suffix}
        </span>
      </div>

      {helpText && <p className="text-xs text-slate-500 slider-help-text hide-on-print no-print">{helpText}</p>}
    </div>
  );
}
