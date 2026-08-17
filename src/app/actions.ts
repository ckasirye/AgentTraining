"use server";

import { neon } from "@neondatabase/serverless";
import { COMPANY_QUESTION, LIKERT_OPTIONS, SECTIONS } from "@/lib/survey-data";

const sql = neon(process.env.DATABASE_URL!);

const LIKERT_VALUES = new Set<string>(LIKERT_OPTIONS.map((option) => option.value));

export type SurveySubmission = {
  company: string;
  answers: Record<string, string>;
  otherText: string;
  freeText: Record<string, string>;
};

export type SubmitResult = { ok: true } | { ok: false; error: string };

function validate(payload: SurveySubmission): string | null {
  if (!COMPANY_QUESTION.options.includes(payload.company)) {
    return "Please select the company you belong to.";
  }

  for (const section of SECTIONS) {
    for (const item of section.items) {
      if (!LIKERT_VALUES.has(payload.answers[item.id])) {
        return `Missing or invalid response for question ${item.no || item.id}.`;
      }
    }
    if (section.choiceQuestion) {
      const cq = section.choiceQuestion;
      const value = payload.answers[cq.id];
      const validOptions = cq.allowOther ? [...cq.options, "Other"] : cq.options;
      if (!value || !validOptions.includes(value)) {
        return `Please answer question ${cq.no}.`;
      }
    }
  }

  return null;
}

export async function submitPulseSurvey(payload: SurveySubmission): Promise<SubmitResult> {
  const validationError = validate(payload);
  if (validationError) {
    return { ok: false, error: validationError };
  }

  const { company, answers, otherText, freeText } = payload;

  try {
    await sql`
      INSERT INTO pulse_survey_responses (
        company,
        q1, q2, q2b, q2c, q3, q4, q5,
        q6, q7, q8, q9, q10, q10_other,
        q11, q12, q13, q14, q14b, q14c, q15,
        q16, q17, q18, q19, q20
      ) VALUES (
        ${company},
        ${answers.q1}, ${answers.q2}, ${answers.q2b}, ${answers.q2c}, ${answers.q3}, ${answers.q4}, ${answers.q5},
        ${answers.q6}, ${answers.q7}, ${answers.q8}, ${answers.q9}, ${answers.q10}, ${answers.q10 === "Other" ? otherText || null : null},
        ${answers.q11}, ${answers.q12}, ${answers.q13}, ${answers.q14}, ${answers.q14b}, ${answers.q14c}, ${freeText.q15 || null},
        ${answers.q16}, ${answers.q17}, ${answers.q18}, ${answers.q19}, ${freeText.q20 || null}
      )
    `;
    return { ok: true };
  } catch (error) {
    console.error("Failed to save pulse survey response", error);
    return { ok: false, error: "Something went wrong saving your response. Please try again." };
  }
}
