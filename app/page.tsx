import Link from "next/link";
import { getLatestNews } from "@/lib/news";
import { getPublishedArticles } from "@/lib/published";

export const revalidate = 600;
export default async function Home() {
  const [stories, published] = await Promise.all([getLatestNews(), getPublishedArticles()]);
  const lead = stories[0];
  const side = stories.slice(1,4);
  return <main className="site-wrap">
    <div className="hero-grid">
      {lead ? <a className="hero-main" href={lead.link} target="_blank" rel="noreferrer" style={lead.image ? {backgroundImage:`url("${lead.image}")`} : {}}>
        <span className="pill">{lead.source} · {lead.category}</span><h1>{lead.title}</h1><p>{lead.description}</p><span className="meta" style={{color:"#eee"}}>Read original report ↗</span>
      </a> : <div className="hero-main"><span className="pill">Swift News</span><h1>Global news. Clear perspectives.</h1><p>Latest headlines are temporarily unavailable. Please refresh shortly.</p></div>}
      <div className="hero-side">{side.map((s)=><article className="side-story" key={s.link}><span className="kicker">{s.category} · {s.source}</span><h3><a href={s.link} target="_blank" rel="noreferrer">{s.title}</a></h3><p className="meta">{s.description}</p></article>)}</div>
    </div>
    {published.length > 0 && <>
      <h2 className="section-title">Swift News stories</h2>
      <div className="news-grid">{published.slice(0,6).map(a=><article className="story-card" key={a.id}>
        {a.image_url ? <Link href={`/article/${a.slug}`}><img className="story-image" src={a.image_url} alt="" /></Link> : <div className="story-image" />}
        <span className="kicker">{a.category || "News"}</span><h3><Link href={`/article/${a.slug}`}>{a.title}</Link></h3><p>{a.excerpt}</p><span className="meta">{a.author || "Swift News"}</span>
      </article>)}</div>
    </>}
    <h2 className="section-title">Latest headlines</h2>
    {stories.length ? <div className="news-grid">{stories.slice(0,18).map((s)=><article className="story-card" key={s.link}>
      {s.image ? <a href={s.link} target="_blank" rel="noreferrer"><img className="story-image" src={s.image} alt="" /></a> : <div className="story-image" />}
      <span className="kicker">{s.category} · {s.source}</span><h3><a href={s.link} target="_blank" rel="noreferrer">{s.title}</a></h3><p>{s.description}</p><span className="meta">{s.pubDate ? new Date(s.pubDate).toLocaleString("en", {dateStyle:"medium"}) : ""}</span>
    </article>)}</div> : <p className="notice">News feeds could not be loaded right now. Check back shortly.</p>}
    <div className="form-box"><h2>Get the Swift News briefing</h2><p>Sign up for updates and the latest headlines.</p><Link className="btn" href="/newsletters">Join the newsletter</Link></div>
  </main>;
}