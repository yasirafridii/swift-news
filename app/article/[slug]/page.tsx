import { notFound } from "next/navigation";
import { getPublishedArticles } from "@/lib/published";
export const revalidate = 600;
export default async function ArticlePage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const articles=await getPublishedArticles();
  const article=articles.find(a=>a.slug===slug);
  if(!article) notFound();
  return <main className="site-wrap article-layout">
    <span className="kicker">{article.category || "News"}</span>
    <h1>{article.title}</h1>
    <p className="meta">By {article.author || "Swift News"}{article.published_at ? ` · ${new Date(article.published_at).toLocaleDateString("en",{dateStyle:"long"})}` : ""}</p>
    {article.image_url && <img className="story-image" style={{margin:"24px 0"}} src={article.image_url} alt="" />}
    {article.excerpt && <p style={{fontSize:21,fontWeight:600}}>{article.excerpt}</p>}
    <div className="article-body">{article.content}</div>
  </main>;
}