"use client";
import {useState,useEffect} from "react";
import {Notices} from "./RequestForm";

const site="https://podcastscwt.substack.com";
const issues=[
  ["Top 5 Most Recommended Podcasts","Which shows keep coming up when audio professionals share their favourites? A look back at 21 interviews.","top-5-most-recommended-podcasts"],
  ["More Structure, Less Vibes in Your Podcasts","An interview about podcast structure, followed by a listening list from the guest.","you-need-more-structure-and-less"],
  ["Lauren Passell’s Podcast Roundup","Podcast picks with a suggested first episode for each show.","lauren-passells-podcast-roundup"],
  ["Celebrities Are Cool, but Document Regular People Too","Producer Jill Achineku shares how curiosity shapes her listening habits.","8-celebrities-are-cool-but-document"],
  ["Take Me As I Am, Whoever I Am","A closer look at an episode from the Curated for Love selection.","take-me-as-i-am-whoever-i-am-curated"]
].map(([title,summary,slug])=>({title,summary,url:site+"/p/"+slug}));

export default function BlogPage(){
  const [latest,setLatest]=useState(null);
  useEffect(()=>{
    const controller=new AbortController();
    fetch(site+"/feed",{signal:controller.signal, credentials:"omit",referrerPolicy:"no-referrer"})
      .then(r=>r.text()).then(xml=>{
        const items=Array.from(new DOMParser().parseFromString(xml,"application/xml").querySelectorAll("item")).map(i=>{
          const read=k=>i.querySelector(k)?.textContent.trim()||"";
          return {title:read("title"),url:read("link"),summary:read("description").replace(/<[^>]+>/g,"").slice(0,220),date:Date.parse(read("pubDate"))};
        }).filter(i=>i.title&&i.url.startsWith(site+"/p/")&&i.date).sort((a,b)=>b.date-a.date);
        if(items.length) setLatest(items[0]);
      }).catch(()=>{ /* Keep the chronological Substack archive accessible. */ });
    return ()=>controller.abort();
  },[]);
  const featured=latest||{title:"The latest issue",summary:"Explore the newest interviews and recommendations in the newsletter archive.",url:site+"/archive?sort=new"};
  return <>
    <section className="page-hero section-shell">
      <div className="page-eyebrow"><span className="live-dot"/> NEWSLETTERS</div>
      <h1>Podcasts Curated<br/><em>with Taste.</em></h1>
      <div className="page-hero-bottom">
        <p>What do the people who make podcasts listen to? Damilola Oyeleke shares interviews, recommendations and episodes to start with.</p>
        <div><a className="button text-only-button" href={site+"/subscribe"}>Subscribe on Substack</a><Notices/></div>
      </div>
    </section>
    <section className="journal section-shell">
      <div className="journal-grid">
        {[featured,...issues.filter(i=>i.url!==featured.url)].map((post,i)=>
          <a className={"journal-card"+(i===0?" journal-feature":"")} href={post.url} key={post.url}>
            {i===0&&<div className="journal-image"><img src="/assets/conversation.jpg" alt=""/></div>}
            <span className="journal-category">{i?"FROM THE ARCHIVE":"LATEST ON SUBSTACK"}</span>
            <h2>{post.title}</h2><p>{post.summary}</p>
            <span className="text-link">Read on Substack</span>
          </a>)}
      </div>
      <div className="journal-note"><a href={site+"/archive"} className="text-link">Browse all issues</a></div>
    </section>
  </>;
}
