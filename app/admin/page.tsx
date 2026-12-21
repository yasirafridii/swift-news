"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
type Article = { id?:string; title:string; slug:string; excerpt:string; content:string; category:string; image_url:string; author:string; is_published:boolean; };
const blank:Article = {title:"",slug:"",excerpt:"",content:"",category:"News",image_url:"",author:"Swift News",is_published:false};
export default function Admin() {
 const [user,setUser]=useState<any>(null), [allowed,setAllowed]=useState(false), [email,setEmail]=useState(""), [password,setPassword]=useState(""), [msg,setMsg]=useState(""), [article,setArticle]=useState<Article>(blank), [items,setItems]=useState<Article[]>([]);
 async function load() {
   if(!supabase) return;
   const {data:{user:u}}=await supabase.auth.getUser(); setUser(u);
   if(!u) return;
   const {data:role}=await supabase.from("user_roles").select("role").eq("user_id",u.id).maybeSingle();
   if(role?.role==="admin" || role?.role==="editor") { setAllowed(true); const {data}=await supabase.from("news_articles").select("*").order("created_at",{ascending:false}); setItems((data||[]) as Article[]); }
 }
 useEffect(()=>{load();},[]);
 async function login(e:React.FormEvent){e.preventDefault(); if(!supabase){setMsg("Supabase environment variables are missing.");return;} const {error}=await supabase.auth.signInWithPassword({email,password});setMsg(error?.message||"Signed in.");if(!error)load();}
 async function save(e:React.FormEvent){e.preventDefault();if(!supabase)return;const payload={...article,slug:article.slug || article.title.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,""),published_at:article.is_published?new Date().toISOString():null};const result=article.id?await supabase.from("news_articles").update(payload).eq("id",article.id):await supabase.from("news_articles").insert(payload);setMsg(result.error?.message||"Article saved.");if(!result.error){setArticle(blank);load();}}
 async function logout(){await supabase?.auth.signOut();setUser(null);setAllowed(false);}
 if(!supabase)return <main className="site-wrap admin-wrap"><h1>Admin dashboard</h1><p className="notice">Supabase environment variables are not configured.</p></main>;
 if(!user)return <main className="site-wrap admin-wrap"><h1>Admin login</h1><form className="form-box" onSubmit={login}><label>Email</label><input className="field" type="email" value={email} onChange={e=>setEmail(e.target.value)} required/><label>Password</label><input className="field" type="password" value={password} onChange={e=>setPassword(e.target.value)} required/><button className="btn">Sign in</button><p>{msg}</p></form><p>Create your own account through Supabase Authentication first, then have its role assigned as admin in the database.</p></main>;
 if(!allowed)return <main className="site-wrap admin-wrap"><h1>Access not granted</h1><p className="notice">Your account is signed in, but it does not have an admin or editor role. Ask the project owner to assign your role in Supabase.</p><button className="btn" onClick={logout}>Sign out</button></main>;
 return <main className="site-wrap admin-wrap"><h1>Swift News Admin</h1><p>Signed in as {user.email} · <button onClick={logout}>Sign out</button></p><form className="form-box" onSubmit={save}><h2>{article.id?"Edit article":"Create article"}</h2>
 {(["title","slug","excerpt","content","category","image_url","author"] as const).map(k=><label key={k} style={{display:"block",textTransform:"capitalize"}}>{k}<input className="field" value={article[k]||""} onChange={e=>setArticle({...article,[k]:e.target.value})}/></label>)}
 <label><input type="checkbox" checked={article.is_published} onChange={e=>setArticle({...article,is_published:e.target.checked})}/> Publish article</label><p><button className="btn">Save article</button> <button type="button" onClick={()=>setArticle(blank)}>Clear</button></p><p>{msg}</p></form>
 <h2>Articles</h2>{items.map((a:any)=><div className="side-story" key={a.id}><b>{a.title}</b> · {a.is_published?"Published":"Draft"} <button onClick={()=>setArticle(a)}>Edit</button></div>)}</main>;
}