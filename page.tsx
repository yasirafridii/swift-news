 "use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
export default function Newsletters() {
  const [email,setEmail] = useState(""); const [message,setMessage] = useState(""); const [busy,setBusy] = useState(false);
  async function submit(e:React.FormEvent) {
    e.preventDefault(); setMessage("");
    if (!supabase) { setMessage("Newsletter is not configured yet. Please try again later."); return; }
    setBusy(true);
    const {error} = await supabase.from("newsletter_subscribers").insert({email:email.trim().toLowerCase()});
    setBusy(false); setMessage(error ? (error.code === "23505" ? "This email is already subscribed." : "Could not subscribe. Please try again.") : "Thank you. You are subscribed!");
    if (!error) setEmail("");
  }
  return <main className="site-wrap article-layout"><span className="kicker">Stay informed</span><h1>Swift Newsletters</h1><p>Get important headlines and stories delivered to your inbox.</p>
    <form className="form-box" onSubmit={submit}><label htmlFor="email">Email address</label><input className="field" id="email" type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/><button className="btn" disabled={busy}>{busy ? "Subscribing..." : "Subscribe"}</button>{message && <p role="status">{message}</p>}</form>
  </main>;
}
