
-- Create community_reports table for computer vision validation
CREATE TABLE public.community_reports (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  location JSONB,
  image_url TEXT,
  report_type TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  ai_validation JSONB,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.community_reports ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view all community reports" 
  ON public.community_reports 
  FOR SELECT 
  USING (true);

CREATE POLICY "Users can create their own community reports" 
  ON public.community_reports 
  FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own community reports" 
  ON public.community_reports 
  FOR UPDATE 
  USING (auth.uid() = user_id);

-- Add trigger for updated_at
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.community_reports
  FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
