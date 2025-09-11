-- Secure turnos table to prevent public PII exposure
-- 1) Add user_id column (nullable for now to avoid breaking existing rows)
ALTER TABLE public.turnos
ADD COLUMN IF NOT EXISTS user_id uuid;

-- 2) Ensure RLS is enabled and enforced
ALTER TABLE public.turnos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.turnos FORCE ROW LEVEL SECURITY;

-- 3) Drop overly-permissive existing policies
DROP POLICY IF EXISTS "Public can create appointments" ON public.turnos;
DROP POLICY IF EXISTS "Public can update appointments" ON public.turnos;
DROP POLICY IF EXISTS "Public can view all appointments" ON public.turnos;

-- 4) Create strict owner-based policies for authenticated users
CREATE POLICY "Users can create their own appointments"
ON public.turnos
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own appointments"
ON public.turnos
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own appointments"
ON public.turnos
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id);

-- Note: We intentionally do not allow DELETE by default. Add a separate admin role policy later if needed.
