import { createClient } from "@supabase/supabase-js";

export type PublishedArticle = {
  id: string; title: string; slug: string; excerpt: string | null;
  content: string | null; image_url: string | null; category: string | null;
  author: string | null; published_at: string | null;
};

export async function getPublishedArticles(): Promise<PublishedArticle[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  try {
    const client = createClient(url, key);
    const { data } = await client.from("news_articles").select(
      "id,title,slug,excerpt,content,image_url,category,author,published_at"
    ).eq("is_published", true).order("published_at", { ascending: false }).limit(24);
    return (data || []) as PublishedArticle[];
  } catch { return []; }
}
