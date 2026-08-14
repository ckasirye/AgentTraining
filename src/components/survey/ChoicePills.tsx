"use client";

import { type AccentKey, ACCENTS } from "@/lib/survey-data";

type ChoicePillsProps = {
  name: string;
  options: string[];
  value?: string;
  onChange: (value: string) => void;
  accent: AccentKey;
  allowOther?: boolean;
  otherValue?: string;
  onOtherChange?: (value: string) => void;
  hasError?: boolean;
};

export function ChoicePills({
  name,
  options,
  value,
  onChange,
  accent,
  allowOther,
  otherValue,
  onOtherChange,
  hasError,
}: ChoicePillsProps) {
  const accentClasses = ACCENTS[accent];
  const isOtherSelected = value === "Other";

  return (
    <div className="flex flex-col gap-3">
      <div role="radiogroup" className="flex flex-wrap gap-2">
        {options.map((option) => {
          const id = `${name}-${option}`;
          const checked = value === option;
          return (
            <label
              key={option}
              htmlFor={id}
              className={`cursor-pointer select-none rounded-full border px-4 py-2 text-sm font-medium transition-all duration-150 ${
                checked
                  ? `${accentClasses.badge} border-transparent text-white shadow-md`
                  : `border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800`
              } ${hasError ? "border-rose-400 ring-2 ring-rose-200 dark:ring-rose-900" : ""}`}
            >
              <input
                type="radio"
                id={id}
                name={name}
                value={option}
                checked={checked}
                onChange={() => onChange(option)}
                className="sr-only"
              />
              {option}
            </label>
          );
        })}
        {allowOther && (
          <label
            htmlFor={`${name}-Other`}
            className={`cursor-pointer select-none rounded-full border px-4 py-2 text-sm font-medium transition-all duration-150 ${
              isOtherSelected
                ? `${accentClasses.badge} border-transparent text-white shadow-md`
                : `border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800`
            } ${hasError ? "border-rose-400 ring-2 ring-rose-200 dark:ring-rose-900" : ""}`}
          >
            <input
              type="radio"
              id={`${name}-Other`}
              name={name}
              value="Other"
              checked={isOtherSelected}
              onChange={() => onChange("Other")}
              className="sr-only"
            />
            Other
          </label>
        )}
      </div>
      {allowOther && isOtherSelected && (
        <input
          type="text"
          value={otherValue ?? ""}
          onChange={(e) => onOtherChange?.(e.target.value)}
          placeholder="Please specify…"
          className={`w-full max-w-sm rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 outline-none transition-colors focus:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 ${accentClasses.ring} focus-visible:ring-2`}
        />
      )}
    </div>
  );
}
