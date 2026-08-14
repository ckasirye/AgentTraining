"use client";

import { LIKERT_OPTIONS, type LikertValue } from "@/lib/survey-data";

const SELECTED_STYLES: Record<LikertValue, string> = {
  SD: "bg-rose-500 border-rose-500 text-white shadow-lg shadow-rose-500/30",
  D: "bg-amber-500 border-amber-500 text-white shadow-lg shadow-amber-500/30",
  A: "bg-teal-500 border-teal-500 text-white shadow-lg shadow-teal-500/30",
  SA: "bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-600/30",
};

const UNSELECTED_STYLES =
  "bg-white border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800";

type LikertScaleProps = {
  name: string;
  value?: LikertValue;
  onChange: (value: LikertValue) => void;
  hasError?: boolean;
};

export function LikertScale({ name, value, onChange, hasError }: LikertScaleProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Response scale"
      className={`flex shrink-0 gap-1.5 sm:gap-2 ${hasError ? "animate-[shake_0.3s]" : ""}`}
    >
      {LIKERT_OPTIONS.map((opt) => {
        const id = `${name}-${opt.value}`;
        const checked = value === opt.value;
        return (
          <label
            key={opt.value}
            htmlFor={id}
            title={opt.label}
            className={`flex h-11 w-11 cursor-pointer select-none items-center justify-center rounded-xl border text-xs font-bold tracking-wide transition-all duration-150 sm:h-12 sm:w-14 ${
              checked ? SELECTED_STYLES[opt.value] : UNSELECTED_STYLES
            } ${hasError ? "border-rose-400 ring-2 ring-rose-200 dark:ring-rose-900" : ""}`}
          >
            <input
              type="radio"
              id={id}
              name={name}
              value={opt.value}
              checked={checked}
              onChange={() => onChange(opt.value)}
              className="sr-only"
            />
            {opt.value}
          </label>
        );
      })}
    </div>
  );
}
