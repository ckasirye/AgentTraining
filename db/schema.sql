-- MCTV Employee Pulse Survey schema
-- One row per completed survey submission.

CREATE TYPE likert_response AS ENUM ('SD', 'D', 'A', 'SA');

CREATE TABLE pulse_survey_responses (
  id bigserial PRIMARY KEY,
  company text NOT NULL CHECK (company IN ('ILAM', 'LIFE')),

  -- A. Manager Effectiveness
  q1 likert_response NOT NULL,
  q2 likert_response NOT NULL,
  q2b likert_response NOT NULL,
  q2c likert_response NOT NULL,
  q3 likert_response NOT NULL,
  q4 likert_response NOT NULL,
  q5 text NOT NULL CHECK (q5 IN ('Listening/communication', 'Feedback', 'Trust/delegation', 'Career support', 'Empathy/care')),

  -- B. Capability
  q6 likert_response NOT NULL,
  q7 likert_response NOT NULL,
  q8 likert_response NOT NULL,
  q9 likert_response NOT NULL,
  q10 text NOT NULL CHECK (q10 IN ('Communication/presentation', 'Excel/data', 'Sales/customer', 'Leadership', 'Digital/AI', 'Other')),
  q10_other text,

  -- C. Trust
  q11 likert_response NOT NULL,
  q12 likert_response NOT NULL,
  q13 likert_response NOT NULL,
  q14 likert_response NOT NULL,
  q14b likert_response NOT NULL,
  q14c likert_response NOT NULL,
  q15 text,

  -- D. Voice
  q16 likert_response NOT NULL,
  q17 likert_response NOT NULL,
  q18 likert_response NOT NULL,
  q19 likert_response NOT NULL,
  q20 text,

  submitted_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX pulse_survey_responses_submitted_at_idx ON pulse_survey_responses (submitted_at);
CREATE INDEX pulse_survey_responses_company_idx ON pulse_survey_responses (company);
