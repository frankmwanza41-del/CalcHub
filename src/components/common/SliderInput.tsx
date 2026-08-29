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
      <div className="flex items-center justify-between gap-3">
        <label className="text-sm font-semibold text-slate-800 flex items-center gap-1.5 print:text-xs print:font-medium">
          {label}
        </label>
        <div className="relative flex items-center">
          {prefix && (
            <span className="absolute left-3 print:static print:mr-0.5 text-slate-400 print:text-slate-900 font-mono text-sm print:text-xs font-medium select-none">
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
              "w-36 sm:w-44 py-1.5 rounded-lg border border-slate-300 bg-white font-mono text-right font-bold text-slate-900 text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all",
              prefix ? "pl-8 pr-3" : suffix ? "pl-3 pr-8" : "px-3"
            )}
          />
          {suffix && (
            <span className="absolute right-3 print:static print:ml-1 text-slate-500 print:text-slate-900 font-sans text-xs print:text-xs font-semibold select-none">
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
      <div className="flex items-center justify-between text-xs text-slate-500 font-medium slider-presets hide-on-print no-print">
        <span>
          {prefix}
          {min.toLocaleString()}
          {suffix}
        </span>
        {presets && presets.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
            {presets.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onChange(p.value)}
                className={cn(
                  "px-2 py-0.5 rounded-md text-[11px] font-semibold transition-all select-none border",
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
        <span>
          {prefix}
          {max.toLocaleString()}
          {suffix}
        </span>
      </div>

      {helpText && <p className="text-xs text-slate-500 slider-help-text hide-on-print no-print">{helpText}</p>}
    </div>
  );
}
