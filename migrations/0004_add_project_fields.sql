-- 0004: Persist stage-routing fields on leads
-- Adds the three fields the stage-based CTA flow collects but never stored:
--   project_stage  stable code (planning / drawing_in_progress / ready_for_quote /
--                  tendering / procurement / plan_idea / site_no_drawings /
--                  design_needed / installation)
--   customer_type  customer identity selected in the quote form
--   area_range     project size band
-- Existing rows keep NULL; historical display-text values are NOT backfilled
-- (old and new values can be mapped side by side on the CRM side).

ALTER TABLE leads ADD COLUMN project_stage TEXT;
ALTER TABLE leads ADD COLUMN customer_type TEXT;
ALTER TABLE leads ADD COLUMN area_range TEXT;

-- Stage-based lead retrieval ("show me every site-without-drawings lead")
CREATE INDEX IF NOT EXISTS idx_leads_project_stage ON leads(project_stage);
