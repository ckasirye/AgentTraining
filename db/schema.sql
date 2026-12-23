-- Agent Training Needs Assessment
-- One row per completed anonymous agent training-needs submission.
CREATE TABLE IF NOT EXISTS agent_training_needs_responses (
  id bigserial PRIMARY KEY,
  team_or_role text CHECK (char_length(team_or_role) <= 120),
  time_in_role text NOT NULL CHECK (time_in_role IN ('Less than 6 months', '6–12 months', '1–3 years', 'More than 3 years')),
  confidence_level text NOT NULL CHECK (confidence_level IN ('Very confident', 'Confident', 'Somewhat confident', 'Not very confident', 'Not confident yet')),
  training_topics jsonb NOT NULL CHECK (jsonb_typeof(training_topics) = 'array'),
  skill_gaps text CHECK (char_length(skill_gaps) <= 3000),
  primary_goal text NOT NULL,
  learning_formats jsonb NOT NULL CHECK (jsonb_typeof(learning_formats) = 'array'),
  learning_mode text NOT NULL,
  session_length text NOT NULL,
  learning_frequency text NOT NULL,
  barriers text CHECK (char_length(barriers) <= 3000),
  success_measure text CHECK (char_length(success_measure) <= 3000),
  additional_comments text CHECK (char_length(additional_comments) <= 3000),
  submitted_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS agent_training_needs_responses_submitted_at_idx
  ON agent_training_needs_responses (submitted_at DESC);
CREATE INDEX IF NOT EXISTS agent_training_needs_responses_topics_idx
  ON agent_training_needs_responses USING gin (training_topics);
