"use server";

import { neon } from "@neondatabase/serverless";

export type SubmitResult = { ok: true } | { ok: false; error: string };

export type AgentTrainingNeedsSubmission = {
  teamOrRole: string;
  timeInRole: string;
  confidenceLevel: string;
  trainingTopics: string[];
  skillGaps: string;
  primaryGoal: string;
  learningFormats: string[];
  learningMode: string;
  sessionLength: string;
  learningFrequency: string;
  barriers: string;
  successMeasure: string;
  additionalComments: string;
};

const TIME_IN_ROLE = ["Less than 6 months", "6–12 months", "1–3 years", "More than 3 years"];
const CONFIDENCE_LEVELS = ["Very confident", "Confident", "Somewhat confident", "Not very confident", "Not confident yet"];
const TRAINING_TOPICS = [
  "Product and service knowledge",
  "Customer communication and empathy",
  "Handling difficult conversations",
  "Sales, negotiation, and influencing",
  "Digital tools, CRM, and systems",
  "Policies, compliance, and data privacy",
  "Problem solving and decision making",
  "Time management and prioritisation",
  "Teamwork and peer coaching",
  "Leadership and coaching skills",
  "Other role-specific skills",
];
const PRIMARY_GOALS = [
  "Serve customers more effectively",
  "Improve accuracy or compliance",
  "Use systems and tools more confidently",
  "Work more efficiently",
  "Build sales or relationship skills",
  "Prepare for more responsibility",
  "Other professional development",
];
const LEARNING_FORMATS = [
  "Instructor-led workshops",
  "Short virtual sessions",
  "Self-paced online courses",
  "Hands-on practice or simulations",
  "Job shadowing or mentoring",
  "Quick guides and reference materials",
];
const LEARNING_MODES = ["In person", "Virtual instructor-led", "Blended (in person and virtual)", "Self-paced, on demand", "One-to-one coaching"];
const SESSION_LENGTHS = ["15–30 minutes", "About 1 hour", "2–3 hours", "Half day", "Full day"];
const LEARNING_FREQUENCIES = ["Weekly short sessions", "Monthly sessions", "A few focused sessions per year", "On-demand when I need it"];

function isOneOf(value: string, choices: readonly string[]) {
  return choices.includes(value);
}

function hasValidTextLength(value: unknown, maximum: number): value is string {
  return typeof value === "string" && value.length <= maximum;
}

function isValidSelectionList(value: unknown, choices: readonly string[]) {
  return Array.isArray(value)
    && value.length > 0
    && value.length <= choices.length
    && value.every((item: unknown) => typeof item === "string" && choices.includes(item));
}

export async function submitAgentTrainingNeedsSurvey(payload: AgentTrainingNeedsSubmission): Promise<SubmitResult> {
  if (!payload || typeof payload !== "object") {
    return { ok: false, error: "Please check your responses and try again." };
  }

  if (
    !hasValidTextLength(payload.teamOrRole, 120)
    || !hasValidTextLength(payload.skillGaps, 3000)
    || !hasValidTextLength(payload.barriers, 3000)
    || !hasValidTextLength(payload.successMeasure, 3000)
    || !hasValidTextLength(payload.additionalComments, 3000)
    || !isOneOf(payload.timeInRole, TIME_IN_ROLE)
    || !isOneOf(payload.confidenceLevel, CONFIDENCE_LEVELS)
    || !isValidSelectionList(payload.trainingTopics, TRAINING_TOPICS)
    || !hasValidTextLength(payload.primaryGoal, 80)
    || !isOneOf(payload.primaryGoal, PRIMARY_GOALS)
    || !isValidSelectionList(payload.learningFormats, LEARNING_FORMATS)
    || !isOneOf(payload.learningMode, LEARNING_MODES)
    || !isOneOf(payload.sessionLength, SESSION_LENGTHS)
    || !isOneOf(payload.learningFrequency, LEARNING_FREQUENCIES)
  ) {
    return { ok: false, error: "Please answer the required questions using the provided options." };
  }

  try {
    const databaseUrl = process.env.DATABASE_URL;
    if (!databaseUrl) {
      return { ok: false, error: "Survey saving is not configured yet. Please contact the administrator." };
    }
    const sql = neon(databaseUrl);

    await sql`
      INSERT INTO agent_training_needs_responses (
        team_or_role, time_in_role, confidence_level, training_topics, skill_gaps,
        primary_goal, learning_formats, learning_mode, session_length,
        learning_frequency, barriers, success_measure, additional_comments
      ) VALUES (
        ${payload.teamOrRole.trim() || null}, ${payload.timeInRole}, ${payload.confidenceLevel},
        ${JSON.stringify(payload.trainingTopics)}::jsonb, ${payload.skillGaps.trim() || null},
        ${payload.primaryGoal}, ${JSON.stringify(payload.learningFormats)}::jsonb,
        ${payload.learningMode}, ${payload.sessionLength}, ${payload.learningFrequency},
        ${payload.barriers.trim() || null}, ${payload.successMeasure.trim() || null},
        ${payload.additionalComments.trim() || null}
      )
    `;
    return { ok: true };
  } catch (error) {
    console.error("Failed to save agent training needs response", error);
    return { ok: false, error: "Something went wrong saving your response. Please try again." };
  }
}
