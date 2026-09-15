'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const sections = [
  ['experience', 'Your experience'],
  ['future', 'Looking ahead'],
  ['contribute', 'Contribute effectively'],
  ['continue', 'Keep doing'],
  ['manager', 'Your manager'],
  ['culture', 'Team culture']
];

const questions = [
  { type: 'rating', name: 'experience', prompt: 'How would you rate your overall experience working within the team?', options: ['Excellent', 'Very Good', 'Good', 'Fair', 'Poor'] },
  { type: 'textarea', name: 'value-most', prompt: 'What do you value most about being part of this team?', rows: 4 },
  { type: 'textarea', name: 'future-change', prompt: 'What changes in our customers, business environment, processes or ways of working should we be paying more attention to?', rows: 5 },
  { type: 'rating', name: 'consulted', prompt: 'How well do you feel the team is currently consulted before important decisions are made?', options: ['Very well', 'Well', 'Fairly well', 'Not very well', 'Not at all'] },
  { type: 'rating', name: 'skills', prompt: 'How well do you feel your skills and ideas are utilised within the team?', options: ['Very well', 'Well', 'Fairly well', 'Not very well', 'Not at all'] },
  { type: 'textarea', name: 'support', prompt: 'What support, resources, skills or training would enable you to contribute more effectively?', rows: 5 },
  { type: 'textarea', name: 'continue-doing', prompt: 'If you could choose three things that the team must continue doing next year, what would they be?', rows: 5 },
  { type: 'rating', name: 'communication', prompt: 'How well does your manager communicate expectations, priorities and important information?', options: ['Very well', 'Well', 'Fairly well', 'Not very well', 'Not at all'] },
  { type: 'rating', name: 'comfortable', prompt: 'How comfortable do you feel approaching your manager with questions, concerns or ideas?', options: ['Very comfortable', 'Comfortable', 'Neutral', 'Uncomfortable', 'Very uncomfortable'] },
  { type: 'rating', name: 'listening', prompt: 'How well does your manager listen, consider feedback and provide support and guidance to team members?', options: ['Very well', 'Well', 'Fairly well', 'Not very well', 'Not at all'] },
  { type: 'rating', name: 'recognition', prompt: 'How effectively does your manager recognize and appreciate good performance?', options: ['Very effectively', 'Effectively', 'Fairly effectively', 'Not very effectively', 'Not at all'] },
  { type: 'textarea', name: 'manager-change', prompt: 'What is one thing you would like your manager to START, STOP & CONTINUE doing?', rows: 5 },
  { type: 'culture', name: 'culture', prompt: 'How would you describe the current level of trust, communication and teamwork within the team?' },
  { type: 'textarea', name: 'leading', prompt: 'If you were leading the team, what is the first thing you would change?', rows: 5 },
  { type: 'textarea', name: 'success', prompt: 'In one sentence, what would make next year a successful year for you?', rows: 4 }
];

function Header() {
  return <header className="site-header"><div className="header-inner"><a className="brand" href="#top" aria-label="Team feedback survey home"><span className="brand-mark" aria-hidden="true">OL</span><span>Ordinary Life</span></a><div className="header-right"><div className="icea-logo"><img src="/layout_set_logo.png" alt="ICEA LION Insurance, Pensions, Investments" /></div><span className="confidential-label">Confidential feedback</span></div></div></header>;
}

function Intro() {
  return <section className="intro" aria-labelledby="survey-title"><div className="intro-copy"><p className="eyebrow">Team feedback survey</p><h1 id="survey-title">Help shape the way we work.</h1><p className="intro-text">Your honest perspective helps us understand what is working well, what needs to change, and where we should focus next.</p><div className="intro-meta"><span>15 questions</span><span>About 5 minutes</span><span>Anonymous</span></div></div><div className="intro-art" aria-hidden="true"><span>01</span><span>LISTEN</span></div></section>;
}

function Question({ question, number }) {
  const prompt = <><span>{String(number).padStart(2, '0')}</span> {question.prompt}</>;
  if (question.type === 'textarea') return <div className="question" data-question><label htmlFor={question.name}>{prompt}</label><textarea id={question.name} name={question.name} rows={question.rows} /></div>;
  if (question.type === 'culture') return <fieldset className="question culture-question" data-question><legend>{prompt}</legend><div className="culture-table"><div /><strong>Trust</strong><strong>Communication</strong><strong>Collaboration</strong>{['Very high', 'High', 'Moderate', 'Low', 'Very low'].map((level) => <Fragment key={level}><span className="scale-label">{level}</span>{['trust', 'communication-level', 'collaboration'].map((name) => <input key={name} type="radio" name={name} value={level} required aria-label={`${name}: ${level}`} />)}</Fragment>)}</div></fieldset>;
  return <fieldset className="question" data-question><legend>{prompt}</legend><div className="option-grid five-columns">{question.options.map((option) => <label className="option" key={option}><input type="radio" name={question.name} value={option} required /><span>{option}</span></label>)}</div></fieldset>;
}

function Section({ id, number, title, range }) {
  return <section className="survey-section" id={id} data-section={number}><div className="section-heading"><span className="section-number">{number}</span><div><p className="eyebrow">Section {String.fromCharCode(64 + Number(number))}</p><h2>{title}</h2>{id === 'manager' && <p className="section-description">Your feedback will help your manager understand their strengths and identify opportunities for personal and leadership development.</p>}</div></div>{questions.slice(range[0], range[1]).map((question, index) => <Question key={question.name} question={question} number={range[0] + index + 1} />)}</section>;
}

export default function Home() {
  const formRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [activeSection, setActiveSection] = useState('experience');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-18% 0px -65% 0px', threshold: [0, .25, .5] });
    sections.forEach(([id]) => observer.observe(document.getElementById(id)));
    return () => observer.disconnect();
  }, []);

  function updateProgress() {
    const items = [...formRef.current.querySelectorAll('[data-question]')];
    const answered = items.filter((item) => [...item.querySelectorAll('input, textarea')].some((input) => input.type === 'radio' ? input.checked : input.value.trim())).length;
    setProgress(Math.round((answered / items.length) * 100));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!formRef.current.reportValidity()) return;
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return <><Header /><main id="top">{!submitted && <><Intro /><div className="survey-layout"><aside className="survey-aside"><div className="progress-wrap"><div className="progress-label"><span>Your progress</span><strong>{progress}%</strong></div><div className="progress-track"><div className="progress-bar" style={{ width: `${progress}%` }} /></div></div><nav className="section-nav" aria-label="Survey sections">{sections.map(([id, label], index) => <a className={activeSection === id ? 'active' : ''} href={`#${id}`} key={id}><span>0{index + 1}</span> {label}</a>)}</nav></aside><form ref={formRef} className="survey-form" onInput={updateProgress} onChange={updateProgress} onSubmit={handleSubmit}><Section id="experience" number="01" title="About your experience" range={[0, 2]} /><Section id="future" number="02" title="Looking ahead" range={[2, 4]} /><Section id="contribute" number="03" title="Contribute effectively" range={[4, 6]} /><Section id="continue" number="04" title="What should we continue doing?" range={[6, 7]} /><Section id="manager" number="05" title="Feedback on your manager" range={[7, 12]} /><Section id="culture" number="06" title="Team culture & future direction" range={[12, 15]} /><div className="form-footer"><p>Thank you for sharing your honest feedback.</p><button type="submit">Submit survey <span aria-hidden="true">↗</span></button></div></form></div></>}{submitted && <section className="success-message" aria-live="polite"><span className="success-icon">✓</span><p className="eyebrow">Response received</p><h2>Thank you for your honesty.</h2><p>Your feedback has been recorded. It will help shape the way we work together.</p><button type="button" onClick={() => setSubmitted(false)}>Review response</button></section>}</main></>;
}
