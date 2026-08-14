"use client";

import { ACCENTS, LIKERT_OPTIONS, type LikertValue, type Section } from "@/lib/survey-data";
import { LikertScale } from "./LikertScale";
import { ChoicePills } from "./ChoicePills";
import { TextAnswer } from "./TextAnswer";

type SectionCardProps = {
  section: Section;
  answers: Record<string, string>;
  onAnswer: (id: string, value: string) => void;
  otherText: string;
  onOtherText: (value: string) => void;
  freeText: Record<string, string>;
  onFreeText: (id: string, value: string) => void;
  errors: Set<string>;
};

export function SectionCard({
  section,
  answers,
  onAnswer,
  otherText,
  onOtherText,
  freeText,
  onFreeText,
  errors,
}: SectionCardProps) {
  const accentClasses = ACCENTS[section.accent];

  return (
    <section
      id={section.id}
      className={`scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 border-t-4 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/60 ${accentClasses.border}`}
    >
      <div className="flex items-start gap-4 px-6 pt-6 sm:px-8">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-base font-bold text-white ${accentClasses.badge}`}
        >
          {section.letter}
        </span>
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 sm:text-xl">
            {section.title}
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{section.description}</p>
        </div>
      </div>

      <div className="mt-6 border-t border-slate-100 dark:border-slate-800">
        <div className={`hidden items-center gap-4 px-6 py-2 text-xs font-semibold uppercase tracking-wide text-slate-400 sm:flex sm:px-8 ${accentClasses.soft}`}>
          <span className="flex-1">Statement</span>
          <div className="flex gap-1.5 sm:gap-2">
            {LIKERT_OPTIONS.map((opt) => (
              <span key={opt.value} className="flex w-11 justify-center sm:w-14" title={opt.label}>
                {opt.value}
              </span>
            ))}
          </div>
        </div>

        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {section.items.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:gap-4 sm:px-8"
            >
              <p className="flex-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {item.no && (
                  <span className={`mr-2 font-semibold ${accentClasses.text}`}>{item.no}.</span>
                )}
                {item.text}
              </p>
              <LikertScale
                name={item.id}
                value={answers[item.id] as LikertValue | undefined}
                onChange={(value) => onAnswer(item.id, value)}
                hasError={errors.has(item.id)}
              />
            </li>
          ))}
        </ul>
      </div>

      {section.choiceQuestion && (
        <div className="border-t border-slate-100 px-6 py-5 dark:border-slate-800 sm:px-8">
          <p className="mb-3 text-sm font-medium text-slate-700 dark:text-slate-300">
            <span className={`mr-1 font-semibold ${accentClasses.text}`}>{section.choiceQuestion.no}.</span>
            {section.choiceQuestion.text}
          </p>
          <ChoicePills
            name={section.choiceQuestion.id}
            options={section.choiceQuestion.options}
            value={answers[section.choiceQuestion.id]}
            onChange={(value) => onAnswer(section.choiceQuestion!.id, value)}
            accent={section.accent}
            allowOther={section.choiceQuestion.allowOther}
            otherValue={otherText}
            onOtherChange={onOtherText}
            hasError={errors.has(section.choiceQuestion.id)}
          />
        </div>
      )}

      {section.textQuestion && (
        <div className="border-t border-slate-100 px-6 py-5 dark:border-slate-800 sm:px-8">
          <p className="mb-3 text-sm font-medium text-slate-700 dark:text-slate-300">
            <span className={`mr-1 font-semibold ${accentClasses.text}`}>{section.textQuestion.no}.</span>
            {section.textQuestion.text}
          </p>
          <TextAnswer
            name={section.textQuestion.id}
            value={freeText[section.textQuestion.id] ?? ""}
            onChange={(value) => onFreeText(section.textQuestion!.id, value)}
            accent={section.accent}
          />
        </div>
      )}
    </section>
  );
}
