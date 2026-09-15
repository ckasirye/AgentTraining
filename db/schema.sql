-- Ordinary Life Team Feedback Survey
-- One row per completed team feedback submission.
CREATE TABLE team_feedback_responses (
  id bigserial PRIMARY KEY,
  experience text NOT NULL,
  value_most text,
  future_change text,
  consulted text NOT NULL,
  skills text NOT NULL,
  support text,
  continue_doing text,
  communication text NOT NULL,
  comfortable text NOT NULL,
  listening text NOT NULL,
  recognition text NOT NULL,
  manager_change text,
  trust text NOT NULL,
  communication_level text NOT NULL,
  collaboration text NOT NULL,
  leading_change text,
  success text,
  submitted_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX team_feedback_responses_submitted_at_idx ON team_feedback_responses (submitted_at);
