-- Create table for auto-generated EV news
CREATE TABLE public.ev_news (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'EV News',
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() + interval '7 days')
);

-- Enable Row Level Security
ALTER TABLE public.ev_news ENABLE ROW LEVEL SECURITY;

-- Allow public read access (news is public content)
CREATE POLICY "Anyone can view news" 
ON public.ev_news 
FOR SELECT 
USING (true);

-- Create index for efficient querying
CREATE INDEX idx_ev_news_created_at ON public.ev_news(created_at DESC);
CREATE INDEX idx_ev_news_expires_at ON public.ev_news(expires_at);

-- Enable realtime for news updates
ALTER PUBLICATION supabase_realtime ADD TABLE public.ev_news;