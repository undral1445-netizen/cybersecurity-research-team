"use client";

import { useState } from "react";
import { publicationCategories } from "@/lib/publications";

function yearOf(text: string) {
  const match = text.match(/\((19|20)\d{2}\)/);
  return match ? match[0].slice(1, -1) : "Он тодорхойгүй";
}

function Citation({ text }: { text: string }) {
  const doi = text.match(/https:\/\/doi\.org\/[^\s]+/);
  if (!doi) return text;
  const start = text.indexOf(doi[0]);
  return <>{text.slice(0, start)}<a className="doi-link" href={doi[0]} target="_blank" rel="noreferrer">{doi[0]}</a>{text.slice(start + doi[0].length)}</>;
}

export function PublicationsExplorer() {
  const [selected, setSelected] = useState<(typeof publicationCategories)[number]["id"]>(publicationCategories[0].id);
  const category = publicationCategories.find(item => item.id === selected) ?? publicationCategories[0];
  const grouped = category.items.reduce<Record<string, string[]>>((all, item) => { const year=yearOf(item); (all[year]??=[]).push(item); return all; }, {});
  const years = Object.keys(grouped).sort((a,b)=>a==="Он тодорхойгүй"?1:b==="Он тодорхойгүй"?-1:Number(b)-Number(a));
  return <div className="publication-layout wrap">
    <aside className="publication-menu" aria-label="Бүтээлийн ангилал">{publicationCategories.map(item=><button className={item.id===selected?"selected":""} key={item.id} onClick={()=>setSelected(item.id)}><span>{item.title}</span><b>{item.items.length}</b></button>)}</aside>
    <section className="publication-category active-category"><div className="category-heading"><div><p>PUBLICATIONS</p><h1>{category.title}</h1></div><span>{category.items.length} бүтээл</span></div>{years.map(year=><div className="year-group" key={year}><h3>{year}</h3><ol>{grouped[year].map((item,index)=><li key={index}><Citation text={item} /></li>)}</ol></div>)}</section>
  </div>;
}
