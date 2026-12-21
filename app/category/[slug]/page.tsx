import Link from "next/link";
import { getLatestNews } from "@/lib/news";
import { getPublishedArticles } from "@/lib/published";
import { categories, categorySlug } from "@/lib/categories";
export const revalidate = 600;
export default async function CategoryPage({ params }: { params: Promise<{slug:string}> }) {
  const {slug} = await params;
  const name = categories.find(c => categorySlug(c) === slug) || "News";
  const [all, articles] = await Promise.all([getLatestNews(), getPublishedArticles()]);
  const dbStories = articles.filter(a => (a.category || "News").toLowerCase() === name.toLowerCase());
  const rssStories = all.filter(s => s.category.toLowerCase() === name.toLowerCase() || (name === "News" && s.category === "News"));
  return <main className="site-wrap"><h1 className="section-title">{name}</h1>
    {dbStories.length > 0 && <div className="news-grid" style={{marginBottom:24}}>{dbStories.map(a=><article className="story-card" key={a.id}>
      {a.image_url ? <Link href={`/article/${a.slug}`}><img className="story-image" src={a.image_url} alt="" /></Link> : <div className="story-image" />}
      <span className="kicker">Swift News</span><h3><Link href={`/article/${a.slug}`}>{a.title}</Link></h3><p>{a.excerpt}</p>
    </article>)}</div>}
    <div className="news-grid">{rssStories.map(s=><article className="story-card" key={s.link}>
      {s.image ? <img className="story-image" src={s.image} alt="" /> : <div className="story-image" />}
      <span className="kicker">{s.source}</span><h3><a href={s.link} target="_blank" rel="noreferrer">{s.title}</a></h3><p>{s.description}</p>
    </article>)}</div>
    {!dbStories.length && !rssStories.length && <p>No stories available in this category yet.</p>}
    <p style={{margin:"25px 0"}}><Link href="/">← Back to home</Link></p>
  </main>;
}