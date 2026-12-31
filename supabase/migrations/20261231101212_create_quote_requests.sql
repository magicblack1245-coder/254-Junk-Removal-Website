/*
# Create quote_requests table for the 254 Junk Removal quote form

1. New Tables
- `quote_requests`: stores quote request submissions from the website contact form.
  - `id` (uuid, primary key, auto-generated)
  - `full_name` (text, not null) — customer's full name
  - `phone` (text, not null) — contact phone number
  - `email` (text, not null) — contact email address
  - `zip` (text, not null) — property location or ZIP code
  - `service` (text, not null) — service requested (junk removal, hauling, etc.)
  - `items` (text) — type of items to remove
  - `amount` (text, not null) — approximate amount of junk (Small/Medium/Large/Not Sure)
  - `preferred_date` (date, nullable) — preferred service date
  - `details` (text) — additional project details
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `quote_requests`.
- No sign-in exists on this site, so policies target `anon, authenticated`.
- INSERT allowed for anyone submitting the public quote form.
- No SELECT/UPDATE/DELETE policies: visitors cannot read anyone's submissions.
  The business owner reads requests through the Supabase dashboard (service role).

3. Grants
- Grant INSERT on `quote_requests` to `anon, authenticated` (the only operation the app performs).
- Grant SELECT on the table to `service_role` for dashboard/owner access.
*/

CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  zip text NOT NULL,
  service text NOT NULL,
  items text,
  amount text NOT NULL,
  preferred_date date,
  details text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON quote_requests TO anon, authenticated;
GRANT SELECT ON quote_requests TO service_role;

DROP POLICY IF EXISTS "Anyone can submit a quote request" ON quote_requests;
CREATE POLICY "Anyone can submit a quote request"
ON quote_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
