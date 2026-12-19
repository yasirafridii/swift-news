export type Story = {
  title: string; link: string; description: string; pubDate: string;
  image: string; source: string; category: string;
};

const feeds = [
  { url: "https://feeds.bbci.co.uk/news/world/rss.xml", source: "BBC", category: "News" },
  { url: "https://feeds.bbci.co.uk/news/business/rss.xml", source: "BBC", category: "Business" },
  { url: "https://feeds.bbci.co.uk/news/technology/rss.xml", source: "BBC", category: "Technology" },
  { url: "https://feeds.bbci.co.uk/sport/rss.xml", source: "BBC", category: "Sport" },
  { url: "https://www.aljazeera.com/xml/rss/all.xml", source: "Al Jazeera", category: "News" }
];

function decode(s: string) {
  return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();
}
function tag(xml: string, name: string) {
  const m = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${name}>`, "i"));
  return m ? decode(m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ")) : "";
}
function imageFrom(xml: string) {
  const m = xml.match(/(?:<media:content|<media:thumbnail|<enclosure)[^>]*(?:url|href)=["']([^"']+)["']/i);
  if (m) return m[1];
  const html = tag(xml, "description");
  return html.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1] || "";
}
export async function getLatestNews(): Promise<Story[]> {
  const results = await Promise.all(feeds.map(async (feed) => {
    try {
      const response = await fetch(feed.url, { next: { revalidate: 600 }, headers: { "User-Agent": "SwiftNews/1.0" } });
      if (!response.ok) return [];
      const xml = await response.text();
      return [...xml.matchAll(/<item\b[\s\S]*?<\/item>/gi)].slice(0, 12).map(([item]) => ({
        title: tag(item, "title") || "Untitled story",
        link: tag(item, "link"),
        description: tag(item, "description").replace(/<[^>]+>/g, "").slice(0, 220),
        pubDate: tag(item, "pubDate"),
        image: imageFrom(item),
        source: feed.source,
        category: feed.category
      })).filter(x => x.title && x.link);
    } catch { return []; }
  }));
  const unique = new Map<string, Story>();
  results.flat().forEach(s => { if (!unique.has(s.link)) unique.set(s.link, s); });
  return [...unique.values()].sort((a,b) => Date.parse(b.pubDate || "") - Date.parse(a.pubDate || ""));
}
