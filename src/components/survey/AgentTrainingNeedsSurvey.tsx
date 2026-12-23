"use client";

import { FormEvent, ReactNode, useEffect, useState } from "react";
import { submitAgentTrainingNeedsSurvey } from "@/app/actions";

const sections = [
  ["context", "01", "Your role & confidence"],
  ["skills", "02", "Skills to strengthen"],
  ["learning", "03", "How you learn best"],
  ["outcomes", "04", "What success looks like"],
] as const;

const topics = [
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

const learningFormats = [
  "Instructor-led workshops",
  "Short virtual sessions",
  "Self-paced online courses",
  "Hands-on practice or simulations",
  "Job shadowing or mentoring",
  "Quick guides and reference materials",
];

function ChoiceQuestion({
  name,
  number,
  children,
  values,
}: {
  name: string;
  number: string;
  children: ReactNode;
  values: string[];
}) {
  return (
    <fieldset className="question" data-question>
      <legend><span>{number}</span> {children}</legend>
      <div className="option-grid five-columns">
        {values.map((value, index) => (
          <label className="option" key={value}>
            <input type="radio" name={name} value={value} required={index === 0} />
            <span>{value}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function CheckboxQuestion({
  name,
  number,
  children,
  values,
}: {
  name: string;
  number: string;
  children: ReactNode;
  values: string[];
}) {
  return (
    <fieldset className="question" data-question>
      <legend><span>{number}</span> {children}</legend>
      <p className="question-hint">Select all that apply.</p>
      <div className="check-grid">
        {values.map((value) => (
          <label className="option" key={value}>
            <input type="checkbox" name={name} value={value} />
            <span>{value}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function TextQuestion({
  id,
  number,
  children,
  rows = 4,
  required = false,
}: {
  id: string;
  number: string;
  children: ReactNode;
  rows?: number;
  required?: boolean;
}) {
  return (
    <div className="question" data-question>
      <label htmlFor={id}><span>{number}</span> {children}</label>
      <textarea id={id} name={id} rows={rows} maxLength={3000} required={required} />
    </div>
  );
}

function SelectQuestion({
  id,
  number,
  children,
  values,
}: {
  id: string;
  number: string;
  children: ReactNode;
  values: string[];
}) {
  return (
    <div className="question" data-question>
      <label htmlFor={id}><span>{number}</span> {children}</label>
      <select className="input-control" id={id} name={id} required defaultValue="">
        <option value="" disabled>Select one</option>
        {values.map((value) => <option key={value} value={value}>{value}</option>)}
      </select>
    </div>
  );
}

export function AgentTrainingNeedsSurvey() {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("context");
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    const form = document.querySelector<HTMLFormElement>("#survey-form");
    if (!form) return;
    const updateProgress = () => {
      const questions = [...form.querySelectorAll<HTMLElement>("[data-question]")];
      const answered = questions.filter((question) =>
        [...question.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>("input, textarea, select")]
          .some((input) => input instanceof HTMLInputElement ? input.checked : input.value.trim().length > 0),
      ).length;
      setProgress(Math.round((answered / questions.length) * 100));
    };
    form.addEventListener("input", updateProgress);
    form.addEventListener("change", updateProgress);
    updateProgress();
    return () => {
      form.removeEventListener("input", updateProgress);
      form.removeEventListener("change", updateProgress);
    };
  }, [submitted]);

  useEffect(() => {
    const observed = sections.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-18% 0px -65% 0px", threshold: [0, 0.25, 0.5] });
    observed.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const trainingTopics = formData.getAll("trainingTopics").map(String);
    const learningFormatsSelected = formData.getAll("learningFormats").map(String);
    if (trainingTopics.length === 0 || learningFormatsSelected.length === 0) {
      const missingGroup = trainingTopics.length === 0 ? "trainingTopics" : "learningFormats";
      form.querySelector<HTMLInputElement>(`input[name="${missingGroup}"]`)?.focus();
      setSubmitError("Please select at least one training topic and one learning format.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const result = await submitAgentTrainingNeedsSurvey({
        teamOrRole: String(formData.get("teamOrRole") ?? ""),
        timeInRole: String(formData.get("timeInRole") ?? ""),
        confidenceLevel: String(formData.get("confidenceLevel") ?? ""),
        trainingTopics,
        skillGaps: String(formData.get("skillGaps") ?? ""),
        primaryGoal: String(formData.get("primaryGoal") ?? ""),
        learningFormats: learningFormatsSelected,
        learningMode: String(formData.get("learningMode") ?? ""),
        sessionLength: String(formData.get("sessionLength") ?? ""),
        learningFrequency: String(formData.get("learningFrequency") ?? ""),
        barriers: String(formData.get("barriers") ?? ""),
        successMeasure: String(formData.get("successMeasure") ?? ""),
        additionalComments: String(formData.get("additionalComments") ?? ""),
      });
      if (!result.ok) {
        setSubmitError(result.error);
        setToast({ type: "error", message: result.error });
        return;
      }
      setToast({ type: "success", message: "Your training needs were saved successfully." });
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      const message = "Something went wrong saving your response. Please try again.";
      setSubmitError(message);
      setToast({ type: "error", message });
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return <><Toast toast={toast} /><section className="success-message" aria-live="polite"><span className="success-icon" aria-hidden="true">✓</span><p className="eyebrow">Response received</p><h2>Thank you for helping us grow.</h2><p>Your training needs have been recorded and will help shape practical learning for our agents.</p><button type="button" onClick={() => setSubmitted(false)}>Review response</button></section></>;
  }

  return <>
    <Toast toast={toast} />
    <header className="site-header"><div className="header-inner"><a className="brand" href="#top" aria-label="Agent training needs survey home"><span className="brand-mark" aria-hidden="true">AT</span><span>Agent learning</span></a><div className="header-right"><span className="confidential-label">Confidential training needs assessment</span></div></div></header>
    <main id="top">
      <section className="intro" aria-labelledby="survey-title"><div className="intro-copy"><p className="eyebrow">Agent training needs assessment</p><h1 id="survey-title">Tell us what would help you grow.</h1><p className="intro-text">Your day-to-day experience helps us plan useful, practical training. Share the skills you want to build and the learning that works best for you.</p><div className="intro-meta"><span>13 questions</span><span>About 6 minutes</span><span>Anonymous</span></div></div><div className="intro-art" aria-hidden="true"><span>01</span><span>LEARN · PRACTISE · GROW</span></div></section>
      <div className="survey-layout"><aside className="survey-aside"><div className="progress-wrap"><div className="progress-label"><span>Your progress</span><strong>{progress}%</strong></div><div className="progress-track"><div className="progress-bar" style={{ width: `${progress}%` }} /></div></div><nav className="section-nav" aria-label="Survey sections">{sections.map(([id, number, title]) => <a className={activeSection === id ? "active" : ""} href={`#${id}`} key={id}><span>{number}</span> {title}</a>)}</nav></aside>
        <form id="survey-form" className="survey-form" onSubmit={handleSubmit}>
          <section className="survey-section" id="context"><div className="section-heading"><span className="section-number">01</span><div><p className="eyebrow">Section A</p><h2>Your role &amp; confidence</h2><p className="section-description">This survey is anonymous. A broad role or team helps us make training relevant without identifying you.</p></div></div><TextQuestion id="teamOrRole" number="01">What is your role or team? (optional)</TextQuestion><SelectQuestion id="timeInRole" number="02" values={["Less than 6 months", "6–12 months", "1–3 years", "More than 3 years"]}>How long have you been in your current role?</SelectQuestion><ChoiceQuestion name="confidenceLevel" number="03" values={["Very confident", "Confident", "Somewhat confident", "Not very confident", "Not confident yet"]}>How confident do you feel handling the main responsibilities of your role?</ChoiceQuestion></section>
          <section className="survey-section" id="skills"><div className="section-heading"><span className="section-number">02</span><div><p className="eyebrow">Section B</p><h2>Skills to strengthen</h2></div></div><CheckboxQuestion name="trainingTopics" number="04" values={topics}>Which areas would you like training or practice in?</CheckboxQuestion><TextQuestion id="skillGaps" number="05">What specific task or situation do you find most challenging in your role?</TextQuestion><SelectQuestion id="primaryGoal" number="06" values={["Serve customers more effectively", "Improve accuracy or compliance", "Use systems and tools more confidently", "Work more efficiently", "Build sales or relationship skills", "Prepare for more responsibility", "Other professional development"]}>What is the most important outcome you want from training?</SelectQuestion></section>
          <section className="survey-section" id="learning"><div className="section-heading"><span className="section-number">03</span><div><p className="eyebrow">Section C</p><h2>How you learn best</h2></div></div><CheckboxQuestion name="learningFormats" number="07" values={learningFormats}>Which learning formats help you learn and remember best?</CheckboxQuestion><SelectQuestion id="learningMode" number="08" values={["In person", "Virtual instructor-led", "Blended (in person and virtual)", "Self-paced, on demand", "One-to-one coaching"]}>How would you prefer to take part?</SelectQuestion><SelectQuestion id="sessionLength" number="09" values={["15–30 minutes", "About 1 hour", "2–3 hours", "Half day", "Full day"]}>What session length works best for you?</SelectQuestion><SelectQuestion id="learningFrequency" number="10" values={["Weekly short sessions", "Monthly sessions", "A few focused sessions per year", "On-demand when I need it"]}>How often would you prefer learning opportunities?</SelectQuestion></section>
          <section className="survey-section" id="outcomes"><div className="section-heading"><span className="section-number">04</span><div><p className="eyebrow">Section D</p><h2>What success looks like</h2></div></div><TextQuestion id="barriers" number="11">What makes it difficult to attend or complete training? (for example: time, shift coverage, access to devices)</TextQuestion><TextQuestion id="successMeasure" number="12">After training, what would you like to be able to do better?</TextQuestion><TextQuestion id="additionalComments" number="13" rows={3}>Anything else you would like us to know about your learning needs?</TextQuestion></section>
          {submitError && <p role="alert" className="submit-error">{submitError}</p>}
          <div className="form-footer"><p>Thank you for helping us build better learning experiences.</p><button type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving..." : <>Submit assessment <span aria-hidden="true">↗</span></>}</button></div>
        </form>
      </div>
    </main>
  </>;
}

function Toast({ toast }: { toast: { type: "success" | "error"; message: string } | null }) {
  if (!toast) return null;
  return <div className={`toast toast-${toast.type}`} role={toast.type === "error" ? "alert" : "status"}>{toast.message}</div>;
}