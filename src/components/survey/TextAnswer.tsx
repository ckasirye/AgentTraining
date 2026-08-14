"use client";

import { type AccentKey, ACCENTS } from "@/lib/survey-data";

type TextAnswerProps = {
  name: string;
  value: string;
  onChange: (value: string) => void;
  accent: AccentKey;
};

export function TextAnswer({ name, value, onChange, accent }: TextAnswerProps) {
  const accentClasses = ACCENTS[accent];

  return (
    <textarea
      id={name}
      name={name}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={3}
      placeholder="Type your answer here…"
      className={`w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-700 outline-none transition-colors placeholder:text-slate-400 focus:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:placeholder:text-slate-600 ${accentClasses.ring} focus-visible:ring-2`}
    />
  );
}
