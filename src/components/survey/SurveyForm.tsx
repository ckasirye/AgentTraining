"use client";

import Image from "next/image";
import { useMemo, useState, useTransition } from "react";
import {
  COMPANY_QUESTION,
  REQUIRED_QUESTION_IDS,
  SECTIONS,
  SURVEY_FOOTER,
  SURVEY_NOTE,
  SURVEY_PURPOSE,
  SURVEY_SUBTITLE,
  SURVEY_TITLE,
} from "@/lib/survey-data";
import { submitPulseSurvey } from "@/app/actions";
import { SectionCard } from "./SectionCard";
import { ProgressBar } from "./ProgressBar";
import { ChoicePills } from "./ChoicePills";
import { Spinner } from "./Spinner";

const REQUIRED_IDS = REQUIRED_QUESTION_IDS;

export function SurveyForm() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [otherText, setOtherText] = useState("");
  const [freeText, setFreeText] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Set<string>>(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const answeredCount = useMemo(
    () => REQUIRED_IDS.filter((id) => Boolean(answers[id])).length,
    [answers],
  );

  function handleAnswer(id: string, value: string) {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    setErrors((prev) => {
      if (!prev.has(id)) return prev;
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }

  function handleFreeText(id: string, value: string) {
    setFreeText((prev) => ({ ...prev, [id]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isPending) return;

    const missing = REQUIRED_IDS.filter((id) => !answers[id]);
    if (missing.length > 0) {
      setErrors(new Set(missing));
      setSubmitError(null);
      const firstMissing = document.getElementById(missing[0]);
      firstMissing?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setErrors(new Set());
    setSubmitError(null);

    startTransition(async () => {
      const result = await submitPulseSurvey({
        company: answers[COMPANY_QUESTION.id],
        answers,
        otherText,
        freeText,
      });

      if (result.ok) {
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setSubmitError(result.error);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  if (submitted) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="h-8 w-8">
            <path
              d="M5 13l4 4L19 7"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h1 className="mt-6 text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Thank you for your feedback
        </h1>
        <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
          Your responses have been recorded. Results will be reported in aggregate and individual answers
          remain confidential.
        </p>
      </div>
    );
  }

  return (
    <>
      <ProgressBar answered={answeredCount} total={REQUIRED_IDS.length} />

      <form
        onSubmit={handleSubmit}
        aria-busy={isPending}
        className={`relative mx-auto max-w-4xl px-4 pb-24 pt-8 transition-opacity sm:px-6 ${
          isPending ? "pointer-events-none opacity-60" : ""
        }`}
      >
        {isPending && (
          <div className="fixed inset-0 z-30 flex items-center justify-center bg-slate-950/30 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-3 rounded-2xl bg-white px-8 py-6 shadow-xl dark:bg-slate-900">
              <Spinner className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                Submitting your responses…
              </p>
            </div>
          </div>
        )}

        <header className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-6 py-10 text-center shadow-xl sm:px-10 sm:py-14">
          <div className="absolute right-4 top-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-white p-2 shadow-lg sm:right-6 sm:top-6 sm:h-28 sm:w-28">
            <Image
              src="/layout_set_logo.png"
              alt="ICEA LION logo"
              width={112}
              height={112}
              className="h-full w-full object-contain"
              priority
            />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">
            Confidential employee feedback
          </p>
          <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">{SURVEY_TITLE}</h1>
          <p className="mt-2 text-sm font-medium text-slate-300 sm:text-base">{SURVEY_SUBTITLE}</p>
        </header>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
          <span className="font-semibold text-slate-800 dark:text-slate-200">Purpose: </span>
          {SURVEY_PURPOSE}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{SURVEY_NOTE}</p>

        <div
          id={COMPANY_QUESTION.id}
          className="mt-8 flex scroll-mt-24 flex-col items-center rounded-3xl border border-slate-200 border-t-4 border-t-slate-800 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:border-t-slate-300 dark:bg-slate-900/60 sm:p-8"
        >
          <h2 className="text-base font-semibold text-slate-800 dark:text-slate-200 sm:text-lg">
            {COMPANY_QUESTION.text}
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{COMPANY_QUESTION.description}</p>
          <div className="mt-4 flex justify-center">
            <ChoicePills
              name={COMPANY_QUESTION.id}
              options={COMPANY_QUESTION.options}
              value={answers[COMPANY_QUESTION.id]}
              onChange={(value) => handleAnswer(COMPANY_QUESTION.id, value)}
              accent="indigo"
              hasError={errors.has(COMPANY_QUESTION.id)}
            />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-8">
          {SECTIONS.map((section) => (
            <SectionCard
              key={section.id}
              section={section}
              answers={answers}
              onAnswer={handleAnswer}
              otherText={otherText}
              onOtherText={setOtherText}
              freeText={freeText}
              onFreeText={handleFreeText}
              errors={errors}
            />
          ))}
        </div>

        {errors.size > 0 && (
          <p className="mt-6 rounded-xl bg-rose-50 px-4 py-3 text-center text-sm font-medium text-rose-600 dark:bg-rose-950/40 dark:text-rose-400">
            Please answer the {errors.size} highlighted question{errors.size > 1 ? "s" : ""} before submitting.
          </p>
        )}

        {submitError && (
          <p className="mt-6 rounded-xl bg-rose-50 px-4 py-3 text-center text-sm font-medium text-rose-600 dark:bg-rose-950/40 dark:text-rose-400">
            {submitError}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-teal-600 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-indigo-500/20 transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
        >
          {isPending ? (
            <>
              <Spinner className="h-5 w-5" />
              Submitting…
            </>
          ) : (
            "Submit Survey"
          )}
        </button>

        <p className="mt-6 text-center text-xs text-slate-400 dark:text-slate-600">{SURVEY_FOOTER}</p>
      </form>
    </>
  );
}
