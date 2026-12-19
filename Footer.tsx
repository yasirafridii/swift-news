import Link from "next/link";
export default function Footer() {
  return <footer className="footer"><div className="site-wrap">
    <div className="brand">swift<b>.</b></div>
    <p>Global news, clear perspectives.</p>
    <p><Link href="/about">About Swift News</Link> · <Link href="/newsletters">Newsletters</Link> · <Link href="/admin">Admin</Link></p>
    <small>© {new Date().getFullYear()} Swift News. Headlines and excerpts link to their original publishers.</small>
  </div></footer>;
}
