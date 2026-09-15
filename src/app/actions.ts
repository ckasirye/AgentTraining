"use server";

import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

export type SubmitResult = { ok: true } | { ok: false; error: string };

export type TeamFeedbackSubmission = {
  experience: string;
  valueMost: string;
  futureChange: string;
  consulted: string;
  skills: string;
  support: string;
  continueDoing: string;
  communication: string;
  comfortable: string;
  listening: string;
  recognition: string;
  managerChange: string;
  trust: string;
  communicationLevel: string;
  collaboration: string;
  leading: string;
  success: string;
};

const TEAM_FEEDBACK_REQUIRED_CHOICES: Record<string, string[]> = {
  experience: ["Excellent", "Very Good", "Good", "Fair", "Poor"],
  consulted: ["Very well", "Well", "Fairly well", "Not very well", "Not at all"],
  skills: ["Very well", "Well", "Fairly well", "Not very well", "Not at all"],
  communication: ["Very well", "Well", "Fairly well", "Not very well", "Not at all"],
  comfortable: ["Very comfortable", "Comfortable", "Neutral", "Uncomfortable", "Very uncomfortable"],
  listening: ["Very well", "Well", "Fairly well", "Not very well", "Not at all"],
  recognition: ["Very effectively", "Effectively", "Fairly effectively", "Not very effectively", "Not at all"],
  trust: ["Very high", "High", "Moderate", "Low", "Very low"],
  communicationLevel: ["Very high", "High", "Moderate", "Low", "Very low"],
  collaboration: ["Very high", "High", "Moderate", "Low", "Very low"],
};

export async function submitTeamFeedbackSurvey(payload: TeamFeedbackSubmission): Promise<SubmitResult> {
  for (const [field, validValues] of Object.entries(TEAM_FEEDBACK_REQUIRED_CHOICES)) {
    if (!validValues.includes(payload[field as keyof TeamFeedbackSubmission])) {
      return { ok: false, error: "Please answer all required survey questions." };
    }
  }

  try {
    await sql`
      INSERT INTO team_feedback_responses (
        experience, value_most, future_change, consulted, skills, support,
        continue_doing, communication, comfortable, listening, recognition,
        manager_change, trust, communication_level, collaboration, leading_change, success
      ) VALUES (
        ${payload.experience}, ${payload.valueMost}, ${payload.futureChange || null},
        ${payload.consulted}, ${payload.skills}, ${payload.support || null},
        ${payload.continueDoing || null}, ${payload.communication}, ${payload.comfortable},
        ${payload.listening}, ${payload.recognition}, ${payload.managerChange || null},
        ${payload.trust}, ${payload.communicationLevel}, ${payload.collaboration},
        ${payload.leading || null}, ${payload.success || null}
      )
    `;
    return { ok: true };
  } catch (error) {
    console.error("Failed to save team feedback response", error);
    return { ok: false, error: "Something went wrong saving your response. Please try again." };
  }
}
