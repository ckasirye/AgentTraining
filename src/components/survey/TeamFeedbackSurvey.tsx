"use client";

import Image from "next/image";
import { Fragment, FormEvent, useEffect, useState } from "react";
import { submitTeamFeedbackSurvey } from "@/app/actions";

const sections = [
  ["experience", "01", "About your experience"],
  ["future", "02", "Looking ahead"],
  ["contribute", "03", "Contribute effectively"],
  ["continue", "04", "Keep doing"],
  ["manager", "05", "Your manager"],
  ["culture", "06", "Team culture"],
] as const;
const options = ["Very well", "Well", "Fairly well", "Not very well", "Not at all"];

function Choices({ name, values = options }: { name: string; values?: string[] }) {
  return <div className="option-grid five-columns">{values.map((value, index) => <label className="option" key={value}><input type="radio" name={name} value={value} required={index === 0} /><span>{value}</span></label>)}</div>;
}

function ChoiceQuestion({ name, number, children, values }: { name: string; number: string; children: React.ReactNode; values?: string[] }) {
  return <fieldset className="question" data-question><legend><span>{number}</span> {children}</legend><Choices name={name} values={values} /></fieldset>;
}

function TextQuestion({ id, number, children, rows = 5 }: { id: string; number: string; children: React.ReactNode; rows?: number }) {
  return <div className="question" data-question><label htmlFor={id}><span>{number}</span> {children}</label><textarea id={id} name={id} rows={rows} /></div>;
}

export function TeamFeedbackSurvey() {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("experience");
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
      const answered = questions.filter((question) => [...question.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea")].some((input) => input instanceof HTMLInputElement && input.type === "radio" ? input.checked : input.value.trim())).length;
      setProgress(Math.round((answered / questions.length) * 100));
    };
    form.addEventListener("input", updateProgress);
    form.addEventListener("change", updateProgress);
    updateProgress();
    return () => { form.removeEventListener("input", updateProgress); form.removeEventListener("change", updateProgress); };
  }, [submitted]);

  useEffect(() => {
    const observed = sections.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-18% 0px -65% 0px", threshold: [0, .25, .5] });
    observed.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setIsSubmitting(true);
    setSubmitError(null);
    const formData = new FormData(event.currentTarget);
    const result = await submitTeamFeedbackSurvey({
      experience: String(formData.get("experience") ?? ""),
      valueMost: String(formData.get("value-most") ?? ""),
      futureChange: String(formData.get("future-change") ?? ""),
      consulted: String(formData.get("consulted") ?? ""),
      skills: String(formData.get("skills") ?? ""),
      support: String(formData.get("support") ?? ""),
      continueDoing: String(formData.get("continue-doing") ?? ""),
      communication: String(formData.get("communication") ?? ""),
      comfortable: String(formData.get("comfortable") ?? ""),
      listening: String(formData.get("listening") ?? ""),
      recognition: String(formData.get("recognition") ?? ""),
      managerChange: String(formData.get("manager-change") ?? ""),
      trust: String(formData.get("trust") ?? ""),
      communicationLevel: String(formData.get("communication-level") ?? ""),
      collaboration: String(formData.get("collaboration") ?? ""),
      leading: String(formData.get("leading") ?? ""),
      success: String(formData.get("success") ?? ""),
    });
    setIsSubmitting(false);
    if (!result.ok) {
      setSubmitError(result.error);
      setToast({ type: "error", message: result.error });
      return;
    }
    setToast({ type: "success", message: "Your feedback was saved successfully." });
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (submitted) return <><Toast toast={toast} /><section className="success-message" aria-live="polite"><span className="success-icon" aria-hidden="true">✓</span><p className="eyebrow">Response received</p><h2>Thank you for your honesty.</h2><p>Your feedback has been recorded. It will help shape the way we work together.</p><button type="button" onClick={() => setSubmitted(false)}>Review response</button></section></>;

  return <>
    <Toast toast={toast} />
    <header className="site-header"><div className="header-inner"><a className="brand" href="#top" aria-label="Team feedback survey home"><span className="brand-mark" aria-hidden="true">OL</span><span>Ordinary Life</span></a><div className="header-right"><div className="icea-logo"><Image src="/layout_set_logo.png" alt="ICEA LION Insurance, Pensions, Investments" width={140} height={78} priority /></div><span className="confidential-label">Confidential feedback</span></div></div></header>
    <main id="top">
      <section className="intro" aria-labelledby="survey-title"><div className="intro-copy"><p className="eyebrow">Team feedback survey</p><h1 id="survey-title">Help shape the way we work.</h1><p className="intro-text">Your honest perspective helps us understand what is working well, what needs to change, and where we should focus next.</p><div className="intro-meta"><span>15 questions</span><span>About 5 minutes</span><span>Anonymous</span></div></div><div className="intro-art" aria-hidden="true"><span>01</span><span>LISTEN</span></div></section>
      <div className="survey-layout"><aside className="survey-aside"><div className="progress-wrap"><div className="progress-label"><span>Your progress</span><strong>{progress}%</strong></div><div className="progress-track"><div className="progress-bar" style={{ width: `${progress}%` }} /></div></div><nav className="section-nav" aria-label="Survey sections">{sections.map(([id, number, title]) => <a className={activeSection === id ? "active" : ""} href={`#${id}`} key={id}><span>{number}</span> {title}</a>)}</nav></aside>
        <form id="survey-form" className="survey-form" onSubmit={handleSubmit}>
          <section className="survey-section" id="experience"><div className="section-heading"><span className="section-number">01</span><div><p className="eyebrow">Section A</p><h2>About your experience</h2></div></div><ChoiceQuestion name="experience" number="01" values={["Excellent", "Very Good", "Good", "Fair", "Poor"]}>How would you rate your overall experience working within the team?</ChoiceQuestion><TextQuestion id="value-most" number="02">What do you value most about being part of this team?</TextQuestion></section>
          <section className="survey-section" id="future"><div className="section-heading"><span className="section-number">02</span><div><p className="eyebrow">Section B</p><h2>Looking ahead</h2></div></div><TextQuestion id="future-change" number="03">What changes in our customers, business environment, processes or ways of working should we be paying more attention to?</TextQuestion><ChoiceQuestion name="consulted" number="04">How well do you feel the team is currently consulted before important decisions are made?</ChoiceQuestion></section>
          <section className="survey-section" id="contribute"><div className="section-heading"><span className="section-number">03</span><div><p className="eyebrow">Section C</p><h2>Contribute effectively</h2></div></div><ChoiceQuestion name="skills" number="05">How well do you feel your skills and ideas are utilised within the team?</ChoiceQuestion><TextQuestion id="support" number="06">What support, resources, skills or training would enable you to contribute more effectively?</TextQuestion></section>
          <section className="survey-section" id="continue"><div className="section-heading"><span className="section-number">04</span><div><p className="eyebrow">Section D</p><h2>What should we continue doing?</h2></div></div><TextQuestion id="continue-doing" number="07">If you could choose three things that the team must continue doing next year, what would they be?</TextQuestion></section>
          <section className="survey-section" id="manager"><div className="section-heading"><span className="section-number">05</span><div><p className="eyebrow">Section E</p><h2>Feedback on your manager</h2><p className="section-description">Your feedback will help your manager understand their strengths and identify opportunities for personal and leadership development.</p></div></div><ChoiceQuestion name="communication" number="08">How well does your manager communicate expectations, priorities and important information?</ChoiceQuestion><ChoiceQuestion name="comfortable" number="09" values={["Very comfortable", "Comfortable", "Neutral", "Uncomfortable", "Very uncomfortable"]}>How comfortable do you feel approaching your manager with questions, concerns or ideas?</ChoiceQuestion><ChoiceQuestion name="listening" number="10">How well does your manager listen, consider feedback and provide support and guidance to team members?</ChoiceQuestion><ChoiceQuestion name="recognition" number="11" values={["Very effectively", "Effectively", "Fairly effectively", "Not very effectively", "Not at all"]}>How effectively does your manager recognize and appreciate good performance?</ChoiceQuestion><TextQuestion id="manager-change" number="12">What is one thing you would like your manager to START, STOP &amp; CONTINUE doing?</TextQuestion></section>
          <section className="survey-section" id="culture"><div className="section-heading"><span className="section-number">06</span><div><p className="eyebrow">Section F</p><h2>Team culture &amp; future direction</h2></div></div><fieldset className="question culture-question" data-question><legend><span>13</span> How would you describe the current level of trust, communication and teamwork within the team?</legend><div className="culture-table"><div /><strong>Trust</strong><strong>Communication</strong><strong>Collaboration</strong>{["Very high", "High", "Moderate", "Low", "Very low"].map((level, index) => <Fragment key={level}><span className="scale-label">{level}</span>{["trust", "communication-level", "collaboration"].map((name) => <input key={name} type="radio" name={name} value={level} required={index === 0} aria-label={`${name}: ${level}`} />)}</Fragment>)}</div></fieldset><TextQuestion id="leading" number="14">If you were leading the team, what is the first thing you would change?</TextQuestion><TextQuestion id="success" number="15" rows={4}>In one sentence, what would make next year a successful year for you?</TextQuestion></section>
          {submitError && <p role="alert" className="submit-error">{submitError}</p>}
          <div className="form-footer"><p>Thank you for sharing your honest feedback.</p><button type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving..." : <>Submit survey <span aria-hidden="true">↗</span></>}</button></div>
        </form>
      </div>
    </main>
  </>;
}

function Toast({ toast }: { toast: { type: "success" | "error"; message: string } | null }) {
  if (!toast) return null;
  return <div className={`toast toast-${toast.type}`} role={toast.type === "error" ? "alert" : "status"}>{toast.message}</div>;
}