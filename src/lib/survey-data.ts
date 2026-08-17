export type LikertValue = "SD" | "D" | "A" | "SA";

export const LIKERT_OPTIONS: { value: LikertValue; label: string }[] = [
  { value: "SD", label: "Strongly Disagree" },
  { value: "D", label: "Disagree" },
  { value: "A", label: "Agree" },
  { value: "SA", label: "Strongly Agree" },
];

export type LikertItem = {
  id: string;
  no: string;
  text: string;
};

export type ChoiceQuestion = {
  id: string;
  no: string;
  text: string;
  options: string[];
  allowOther?: boolean;
};

export type TextQuestion = {
  id: string;
  no: string;
  text: string;
};

export type AccentKey = "indigo" | "teal" | "violet" | "rose";

export type Section = {
  id: string;
  letter: string;
  title: string;
  description: string;
  accent: AccentKey;
  items: LikertItem[];
  choiceQuestion?: ChoiceQuestion;
  textQuestion?: TextQuestion;
};

export const ACCENTS: Record<
  AccentKey,
  {
    badge: string;
    border: string;
    text: string;
    ring: string;
    soft: string;
    bar: string;
  }
> = {
  indigo: {
    badge: "bg-indigo-600",
    border: "border-t-indigo-500",
    text: "text-indigo-700 dark:text-indigo-400",
    ring: "focus-visible:ring-indigo-500",
    soft: "bg-indigo-50 dark:bg-indigo-950/40",
    bar: "bg-indigo-500",
  },
  teal: {
    badge: "bg-teal-600",
    border: "border-t-teal-500",
    text: "text-teal-700 dark:text-teal-400",
    ring: "focus-visible:ring-teal-500",
    soft: "bg-teal-50 dark:bg-teal-950/40",
    bar: "bg-teal-500",
  },
  violet: {
    badge: "bg-violet-600",
    border: "border-t-violet-500",
    text: "text-violet-700 dark:text-violet-400",
    ring: "focus-visible:ring-violet-500",
    soft: "bg-violet-50 dark:bg-violet-950/40",
    bar: "bg-violet-500",
  },
  rose: {
    badge: "bg-rose-600",
    border: "border-t-rose-500",
    text: "text-rose-700 dark:text-rose-400",
    ring: "focus-visible:ring-rose-500",
    soft: "bg-rose-50 dark:bg-rose-950/40",
    bar: "bg-rose-500",
  },
};

export const SURVEY_TITLE = "MCTV Employee Pulse Survey";
export const SURVEY_SUBTITLE = "Manager Effectiveness • Capability • Trust • Voice";
export const SURVEY_PURPOSE =
  "To follow up on the staff MCTV activity and identify focused, practical improvements. For Questions 1–4 and 6–9, tick one response: SD = Strongly Disagree; D = Disagree; A = Agree; SA = Strongly Agree.";
export const SURVEY_NOTE =
  "Honest feedback will help management distinguish immediate concerns, practical improvements and longer-term initiatives. Individual responses should remain confidential.";
export const SURVEY_FOOTER = "Confidential employee feedback • Results will be reported in aggregate";

export const COMPANY_QUESTION = {
  id: "company",
  text: "Which company do you belong to?",
  description: "Select the ICEA LION entity you are employed by.",
  options: ["ILAM", "LIFE"],
};

export const SECTIONS: Section[] = [
  {
    id: "manager-effectiveness",
    letter: "A",
    title: "Manager Effectiveness",
    description: "Measures the day-to-day behaviours employees identified as most important.",
    accent: "indigo",
    items: [
      { id: "q1", no: "1", text: "My manager listens to my views and takes them seriously" },
      { id: "q2", no: "2", text: "My manager provides timely, balanced and constructive feedback." },
      { id: "q2b", no: "", text: "My manager communicates expectations and priorities clearly." },
      { id: "q2c", no: "", text: "My manager treats me with empathy and genuine care for me as a person." },
      { id: "q3", no: "3", text: "My manager trusts and empowers me, without unnecessary micromanagement." },
      { id: "q4", no: "4", text: "My manager holds meaningful career and development discussions with me" },
    ],
    choiceQuestion: {
      id: "q5",
      no: "5",
      text: "Which manager behaviour should be improved first?",
      options: ["Listening/communication", "Feedback", "Trust/delegation", "Career support", "Empathy/care"],
    },
  },
  {
    id: "capability",
    letter: "B",
    title: "Capability",
    description: "Identifies priority skills and whether employees can apply them safely at work.",
    accent: "teal",
    items: [
      { id: "q6", no: "6", text: "I have the skills and knowledge required to perform my current role effectively." },
      { id: "q7", no: "7", text: "I have access to relevant learning, coaching or practical development opportunities." },
      {
        id: "q8",
        no: "8",
        text: "I am given opportunities to apply new skills through projects, assignments, job shadowing or rotation.",
      },
      {
        id: "q9",
        no: "9",
        text: "I understand which digital and AI tools are approved and how to use them without exposing confidential information.",
      },
    ],
    choiceQuestion: {
      id: "q10",
      no: "10",
      text: "Which capability would most improve your performance?",
      options: ["Communication/presentation", "Excel/data", "Sales/customer", "Leadership", "Digital/AI"],
      allowOther: true,
    },
  },
  {
    id: "trust",
    letter: "C",
    title: "Trust",
    description: "Measures respectful treatment, confidence in reporting concerns and organisational reliability.",
    accent: "violet",
    items: [
      { id: "q11", no: "11", text: "I am treated with dignity, respect and fairness by colleagues and managers." },
      {
        id: "q12",
        no: "12",
        text: "I can report bullying, inappropriate behaviour or other concerns without fear of retaliation.",
      },
      { id: "q13", no: "13", text: "I trust the organisation to handle concerns confidentially, fairly and consistently." },
      {
        id: "q14",
        no: "14",
        text: "Management explains important decisions and consults employees where appropriate.",
      },
      { id: "q14b", no: "b", text: "Management delivers on the commitments it makes to employees." },
      {
        id: "q14c",
        no: "c",
        text: "I can rely on the Company to meet its basic obligations to staff, such as paying salaries on a predictable, agreed schedule.",
      },
    ],
    textQuestion: {
      id: "q15",
      no: "15",
      text: "What one action would most improve trust in management and HR?",
    },
  },
  {
    id: "voice",
    letter: "D",
    title: "Voice",
    description: "Tests whether ideas are welcomed, considered and followed by a visible response.",
    accent: "rose",
    items: [
      {
        id: "q16",
        no: "16",
        text: "I feel safe expressing ideas or respectfully challenging existing ways of working.",
      },
      {
        id: "q17",
        no: "17",
        text: "My manager and management give employee suggestions fair and serious consideration.",
      },
      {
        id: "q18",
        no: "18",
        text: "Employees receive feedback on ideas raised, including an explanation when an idea cannot be implemented.",
      },
      { id: "q19", no: "19", text: "I know which channels to use to raise an idea, suggestion or concern." },
    ],
    textQuestion: {
      id: "q20",
      no: "20",
      text: "What one practical workplace improvement should management consider, and what benefit would it provide?",
    },
  },
];

export const REQUIRED_QUESTION_IDS: string[] = [
  COMPANY_QUESTION.id,
  ...SECTIONS.flatMap((section) => [
    ...section.items.map((item) => item.id),
    ...(section.choiceQuestion ? [section.choiceQuestion.id] : []),
  ]),
];
