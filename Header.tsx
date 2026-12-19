import Link from "next/link";
import { categories, categorySlug } from "@/lib/categories";

export default function Header() {
  return <>
    <div className="topline"><div className="site-wrap">INDEPENDENT GLOBAL COVERAGE · NEWS THAT MATTERS</div></div>
    <header className="site-wrap">
      <div className="brand-row">
        <Link href="/" aria-label="Swift News home"><div className="brand">swift<b>.</b></div><div className="brand-sub">News · World · Perspective</div></Link>
        <Link className="btn" href="/newsletters">Subscribe</Link>
      </div>
      <nav className="nav" aria-label="Main navigation">
        {categories.map((c) => <Link key={c} href={c === "Home" ? "/" : c === "Newsletters" ? "/newsletters" : `/category/${categorySlug(c)}`}>{c}</Link>)}
      </nav>
    </header>
  </>;
}
