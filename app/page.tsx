'use client';
import { useEffect, useState } from 'react';
import { Activity, ArrowUpRight, Bell, ChevronDown, FolderKanban, Globe2, ImagePlus, LayoutDashboard, Menu, Plus, Search, Settings2, Shirt, Sparkles, Store, Users, X } from 'lucide-react';

const initialArtists = [
  {name:'Nicki Minaj', initials:'NM', tone:'pink', projects:0, products:0},
];
const sections = [
  ['Overview',LayoutDashboard],['My Artists',Users],['Eras & Projects',FolderKanban],['Reference Library',ImagePlus],['Website Studio',Globe2],['Merchandise Studio',Shirt],['Store Builder',Store],['Brand & Identity',Sparkles],['Media & Campaigns',Activity],['Fan Community',Users],['Analytics',Activity],['Settings',Settings2]
] as const;
const studios = [
  {name:'Website Studio',desc:'Build artist websites, era pages, and fan destinations.',icon:Globe2,tone:'lavender',tag:'DESIGN + PUBLISH'},
  {name:'Merchandise Studio',desc:'Create products, colorways, mockups, and collections.',icon:Shirt,tone:'rose',tag:'PRODUCT DESIGN'},
  {name:'Reference Library',desc:'Collect visual references and translate them into creative direction.',icon:ImagePlus,tone:'blue',tag:'VISUAL RESEARCH'},
  {name:'Store Builder',desc:'Organize products, collections, and storefront layouts.',icon:Store,tone:'gold',tag:'COMMERCE'}
];
export default function Home(){
 const [artists,setArtists]=useState(initialArtists); const [active,setActive]=useState('Nicki Minaj');
 const [section,setSection]=useState('Overview'); const [modal,setModal]=useState(false); const [name,setName]=useState(''); const [mobile,setMobile]=useState(false); const [storageReady,setStorageReady]=useState(false);
 useEffect(()=>{try{const saved=localStorage.getItem('artist-world-hq:artists');const savedActive=localStorage.getItem('artist-world-hq:active-artist');if(saved){const parsed=JSON.parse(saved);if(Array.isArray(parsed)&&parsed.length){setArtists(parsed);if(savedActive&&parsed.some(a=>a.name===savedActive))setActive(savedActive);}}}catch(error){console.error('Could not restore artist workspaces',error);}finally{setStorageReady(true);}},[]);
 useEffect(()=>{if(!storageReady)return;try{localStorage.setItem('artist-world-hq:artists',JSON.stringify(artists));localStorage.setItem('artist-world-hq:active-artist',active);}catch(error){console.error('Could not save artist workspaces',error);}},[artists,active,storageReady]);
 const current=artists.find(a=>a.name===active)??artists[0];
 function addArtist(){const n=name.trim();if(!n||artists.some(a=>a.name.toLowerCase()===n.toLowerCase()))return;setArtists([...artists,{name:n,initials:n.split(/\\s+/).map(x=>x[0]).join('').slice(0,2).toUpperCase(),tone:'purple',projects:0,products:0}]);setActive(n);setName('');setModal(false);}
 return <main className="layout">
  <aside className={mobile?'sidebar show':'sidebar'}>
   <div className="brand"><div className="mark">AW</div><div><b>ARTIST WORLD</b><small>HQ / CREATIVE OS</small></div><button className="close mobile" onClick={()=>setMobile(false)}><X size={18}/></button></div>
   <div className="micro">WORKSPACE</div><button className="switch" onClick={()=>setActive(active==='Nicki Minaj'?'Artist Two':'Nicki Minaj')}><span className={'avatar '+current.tone}>{current.initials}</span><span><b>{current.name}</b><small>Artist workspace</small></span><ChevronDown size={15}/></button>
   <div className="micro navtitle">STUDIO</div><nav>{sections.map(([label,Icon])=><button key={label} onClick={()=>{setSection(label);setMobile(false)}} className={section===label?'nav active':'nav'}><Icon size={16}/>{label}</button>)}</nav>
   <div className="sidebar-foot"><div className="help"><b>Need a hand?</b><p>Explore your studios and see how your creative workflow connects.</p><span>OPEN HQ GUIDE ↗</span></div><div className="account"><span className="avatar dark">U</span><span><b>Your account</b><small>Studio administrator</small></span></div></div>
  </aside>
  {mobile&&<button className="scrim" onClick={()=>setMobile(false)}/>}
  <section className="main">
   <header><button className="mobile menu" onClick={()=>setMobile(true)}><Menu/></button><div className="crumb">ARTIST WORLD HQ <i>/</i> {section.toUpperCase()}</div><div className="tools"><div className="search"><Search size={15}/><input placeholder="Search your studio..."/></div><button className="bell"><Bell size={18}/></button><span className="avatar dark">U</span></div></header>
   <div className="content">
    <div className="welcome"><div><div className="eyebrow"><i/> YOUR CREATIVE UNIVERSE</div><h1>Good to see you<span>.</span></h1><p>One home for every artist, every era, and everything you create.</p></div><button className="primary" onClick={()=>setModal(true)}><Plus size={16}/> Add an artist</button></div>
    <section className="hero"><div className="hero-copy"><div className="hero-label">✧ THE CREATIVE OPERATING SYSTEM</div><h2>Build their world.<br/><em>Own every detail.</em></h2><p>Design official websites, shape iconic eras, create merchandise, and bring fan experiences together — all in one connected studio.</p><button onClick={()=>setSection('Website Studio')}>Explore your studios <ArrowUpRight size={15}/></button></div><div className="planet"><div className="ring one"/><div className="ring two"/><div className="sphere">AW</div><span className="float f1">◈ WEBSITE&nbsp; 01</span><span className="float f2">◇ MERCH&nbsp; 02</span><span className="float f3">✧ ARTIST ERA&nbsp; 03</span></div><small className="hero-index">01 — 04 &nbsp; CREATIVE SUITE</small></section>
    <div className="section-head"><div><div className="eyebrow">YOUR ROSTER</div><h2>Artist workspaces</h2><p>Every artist has their own independent creative world.</p></div><button className="link" onClick={()=>setSection('My Artists')}>View all artists ↗</button></div>
    <div className="artists">{artists.map(a=><button key={a.name} onClick={()=>setActive(a.name)} className={'artist '+(active===a.name?'chosen':'')}><div className="artist-top"><span className={'tile '+a.tone}>{a.initials}</span><span>•••</span></div><b>{a.name}</b><small>{a.name==='Nicki Minaj'?'Primary workspace':'Artist workspace'}</small><div className="stats"><span>▧ {a.projects} projects</span><span>♧ {a.products} products</span></div><strong>Open workspace ↗</strong></button>)}</div>
    <div className="section-head studio-head"><div><div className="eyebrow">THE CREATIVE SUITE</div><h2>Your studios</h2><p>Connected tools. One creative workflow.</p></div><small>04 CORE STUDIOS</small></div>
    <div className="studios">{studios.map(s=><button className="studio" key={s.name} onClick={()=>setSection(s.name)}><span className={'studio-icon '+s.tone}><s.icon size={20}/></span><small>{s.tag}</small><b>{s.name}</b><p>{s.desc}</p><strong>Open studio ↗</strong></button>)}</div>
    <div className="tip"><span>✧</span><div><b>Start with a reference. Build something unmistakably yours.</b><p>Upload a website, campaign, or product reference and translate its visual language into your artist's world.</p></div><button onClick={()=>setSection('Reference Library')}>Add references +</button></div>
    <footer>ARTIST WORLD HQ <span>CREATED FOR THE CULTURE ✳</span></footer>
   </div>
  </section>
  {modal&&<div className="overlay" onClick={()=>setModal(false)}><div className="dialog" onClick={e=>e.stopPropagation()}><button className="x" onClick={()=>setModal(false)}><X/></button><div className="eyebrow">EXPAND YOUR ROSTER</div><h2>Add an artist</h2><p>Create a separate workspace for an artist. Their projects and assets will be managed independently as the platform grows.</p><label>Artist or brand name</label><input value={name} onChange={e=>setName(e.target.value)} onKeyDown={e=>e.key==='Enter'&&addArtist()} placeholder="Enter a name..."/><div className="dialog-actions"><button onClick={()=>setModal(false)}>Cancel</button><button className="primary" disabled={!name.trim()} onClick={addArtist}><Plus size={15}/> Create workspace</button></div></div></div>}
 </main>
}
