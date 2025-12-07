import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const NEWS_TOPICS = [
  "Latest breakthrough in solid-state EV battery technology",
  "New fast-charging infrastructure expansion announcement",
  "Major automaker's new electric vehicle model reveal",
  "EV battery recycling innovations and sustainability",
  "Government incentives for electric vehicle adoption",
  "Tesla's latest technology and market updates",
  "Comparison of newest electric SUVs and trucks",
  "Advancements in vehicle-to-grid (V2G) technology",
  "EV range improvements and efficiency breakthroughs",
  "Autonomous driving features in electric vehicles",
  "New lithium-ion alternatives for EV batteries",
  "Electric commercial vehicle and fleet solutions",
  "Home charging solutions and smart grid integration",
  "EV market growth statistics and predictions",
  "Battery management system innovations",
  "Wireless EV charging technology developments",
  "Electric aviation and eVTOL advancements",
  "Hydrogen fuel cell vs battery electric comparison",
  "EV insurance and ownership cost analysis",
  "Smart city integration with electric vehicles",
];

const NEWS_IMAGES = [
  "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=800&q=80",
  "https://images.unsplash.com/photo-1619317501286-f0b54bb7bdf4?w=800&q=80",
  "https://images.unsplash.com/photo-1617704548623-340376564e68?w=800&q=80",
  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
  "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80",
  "https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=800&q=80",
  "https://images.unsplash.com/photo-1571987502227-9231b837d92a?w=800&q=80",
  "https://images.unsplash.com/photo-1562141961-b5d1ece66ce8?w=800&q=80",
  "https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&q=80",
  "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=800&q=80",
];

const CATEGORIES = ["EV News", "Battery Tech", "Charging", "Industry", "Innovation"];

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!LOVABLE_API_KEY || !SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
      throw new Error("Missing required environment variables");
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    // Delete expired news
    const { error: deleteError } = await supabase
      .from("ev_news")
      .delete()
      .lt("expires_at", new Date().toISOString());

    if (deleteError) {
      console.error("Error deleting expired news:", deleteError);
    }

    // Check how many articles created today
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const { data: todayNews, error: countError } = await supabase
      .from("ev_news")
      .select("id")
      .gte("created_at", todayStart.toISOString());

    if (countError) {
      console.error("Error counting today's news:", countError);
    }

    // Generate up to 10 articles per day
    const articlesToGenerate = Math.max(0, 10 - (todayNews?.length || 0));

    if (articlesToGenerate === 0) {
      console.log("Already have 10 articles for today");
      return new Response(
        JSON.stringify({ message: "Daily article limit reached", generated: 0 }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log(`Generating ${articlesToGenerate} news articles`);

    const generatedArticles = [];
    const usedTopics: number[] = [];
    const usedImages: number[] = [];

    for (let i = 0; i < articlesToGenerate; i++) {
      // Pick unique topic and image
      let topicIndex: number;
      do {
        topicIndex = Math.floor(Math.random() * NEWS_TOPICS.length);
      } while (usedTopics.includes(topicIndex) && usedTopics.length < NEWS_TOPICS.length);
      usedTopics.push(topicIndex);

      let imageIndex: number;
      do {
        imageIndex = Math.floor(Math.random() * NEWS_IMAGES.length);
      } while (usedImages.includes(imageIndex) && usedImages.length < NEWS_IMAGES.length);
      usedImages.push(imageIndex);

      const topic = NEWS_TOPICS[topicIndex];
      const imageUrl = NEWS_IMAGES[imageIndex % NEWS_IMAGES.length];
      const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];

      const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash",
          messages: [
            {
              role: "system",
              content: `You are an expert EV industry journalist. Write engaging, factual news articles about electric vehicles, batteries, and charging infrastructure. Your articles should be informative, well-structured, and exciting to read. Always present realistic, plausible industry updates.`,
            },
            {
              role: "user",
              content: `Write a news article about: "${topic}"

Return a JSON object with these exact fields:
{
  "title": "Compelling headline (max 80 chars)",
  "summary": "Brief 2-sentence summary for preview",
  "content": "Full article content (400-500 words) with proper paragraphs"
}

Make it sound like real breaking news from today. Include specific (but fictional) company names, statistics, and quotes to make it engaging.`,
            },
          ],
          max_tokens: 1500,
        }),
      });

      if (!response.ok) {
        console.error("AI generation failed:", await response.text());
        continue;
      }

      const data = await response.json();
      let articleData;

      try {
        const content = data.choices?.[0]?.message?.content || "";
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          articleData = JSON.parse(jsonMatch[0]);
        }
      } catch (parseError) {
        console.error("Failed to parse article JSON:", parseError);
        continue;
      }

      if (articleData?.title && articleData?.summary && articleData?.content) {
        const { data: inserted, error: insertError } = await supabase
          .from("ev_news")
          .insert({
            title: articleData.title,
            summary: articleData.summary,
            content: articleData.content,
            image_url: imageUrl,
            category: category,
          })
          .select()
          .single();

        if (insertError) {
          console.error("Error inserting news:", insertError);
        } else {
          generatedArticles.push(inserted);
          console.log("Generated article:", articleData.title);
        }
      }

      // Small delay between generations
      await new Promise((resolve) => setTimeout(resolve, 500));
    }

    return new Response(
      JSON.stringify({
        message: `Generated ${generatedArticles.length} articles`,
        articles: generatedArticles,
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("News generation error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
