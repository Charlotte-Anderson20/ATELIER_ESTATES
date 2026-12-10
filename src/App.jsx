import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ArrowRight, Search, MapPin, BedDouble, Bath, Maximize2, Heart, Menu, X, SlidersHorizontal, Instagram, Facebook, Linkedin, ChevronDown, Play, Check, Building2, KeyRound, ShieldCheck } from 'lucide-react';

const listings = [
 {id:1,name:'The Meridian Residence',place:'Miami Beach, Florida',price:'$2,850,000',beds:4,baths:3,area:'3,240',kind:'House',status:'FEATURED',photo:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=90'},
 {id:2,name:'Casa del Mar',place:'Malibu, California',price:'$4,200,000',beds:5,baths:4,area:'4,100',kind:'Villa',status:'NEW',photo:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=90'},
 {id:3,name:'Parkline Penthouse',place:'Manhattan, New York',price:'$1,790,000',beds:3,baths:2,area:'1,860',kind:'Apartment',status:'OPEN HOUSE',photo:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90'},
 {id:4,name:'The Oak Estate',place:'Austin, Texas',price:'$1,250,000',beds:4,baths:3,area:'3,520',kind:'House',status:'',photo:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=90'},
 {id:5,name:'Solstice Villa',place:'Scottsdale, Arizona',price:'$2,100,000',beds:4,baths:4,area:'3,870',kind:'Villa',status:'EXCLUSIVE',photo:'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=90'},
 {id:6,name:'Westside Loft',place:'Brooklyn, New York',price:'$980,000',beds:2,baths:2,area:'1,540',kind:'Apartment',status:'',photo:'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=90'}
];
const locations=['All locations','Miami Beach','Malibu','Manhattan','Austin','Scottsdale','Brooklyn'];

export default function App(){
 const [menu,setMenu]=useState(false),[term,setTerm]=useState(''),[kind,setKind]=useState('Any type'),[location,setLocation]=useState('All locations'),[saved,setSaved]=useState([]),[email,setEmail]=useState(''),[joined,setJoined]=useState(false),[showAll,setShowAll]=useState(false);
 const filtered=useMemo(()=>listings.filter(x=>(kind==='Any type'||x.kind===kind)&&(location==='All locations'||x.place.includes(location))&&(`${x.name} ${x.place}`.toLowerCase().includes(term.toLowerCase()))),[kind,location,term]);
 const go=id=>{document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setMenu(false)};
 const toggle=id=>setSaved(s=>s.includes(id)?s.filter(v=>v!==id):[...s,id]);
 return <div className="app">
  <header className="header">
   <a className="logo" href="#"><span className="logo-icon">A</span><span className="logo-words">ATELIER<span>ESTATES</span></span></a>
   <nav className={menu?'navigation open':'navigation'}><a href="#homes" onClick={()=>setMenu(false)}>Buy a home</a><a href="#services" onClick={()=>setMenu(false)}>Our services</a><a href="#story" onClick={()=>setMenu(false)}>About us</a><a href="#insights" onClick={()=>setMenu(false)}>Insights</a><button className="mobile-contact" onClick={()=>go('contact')}>Talk to an advisor <ArrowUpRight size={16}/></button></nav>
   <button className="header-contact" onClick={()=>go('contact')}>Talk to an advisor <ArrowUpRight size={16}/></button>
   <button className="hamburger" aria-label="Toggle navigation" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
  </header>
  <main>
   <section className="hero">
    <img className="hero-photo" src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=95" alt="Contemporary luxury home with pool"/>
    <div className="hero-shade"/>
    <div className="hero-content"><div className="hero-kicker"><span/> REAL ESTATE, REDEFINED</div><h1>Live beyond<br/>the <i>ordinary.</i></h1><p>Discover distinctive homes and spaces designed around the way you want to live.</p><div className="hero-buttons"><button className="btn-primary" onClick={()=>go('homes')}>Explore properties <ArrowUpRight size={17}/></button><button className="video-link" onClick={()=>go('story')}><span><Play size={13} fill="currentColor"/></span> Meet Atelier</button></div></div>
    <div className="hero-bottom"><div className="hero-location"><MapPin size={15}/> HANDPICKED HOMES. EXCEPTIONAL PLACES.</div><div className="hero-count"><b>01</b> <span>/</span> 06</div></div>
    <div className="floating-note"><span className="note-dot"/> THE ART OF FINDING HOME</div>
   </section>
   <section className="search-section">
    <div className="search-intro"><span>START YOUR SEARCH</span><h2>Find your <em>place.</em></h2></div>
    <div className="search-panel">
     <label className="search-field"><span>LOCATION</span><div><MapPin size={17}/><select value={location} onChange={e=>setLocation(e.target.value)}>{locations.map(v=><option key={v}>{v}</option>)}</select><ChevronDown size={14}/></div></label>
     <label className="search-field"><span>PROPERTY TYPE</span><div><Building2 size={17}/><select value={kind} onChange={e=>setKind(e.target.value)}>{['Any type','House','Villa','Apartment'].map(v=><option key={v}>{v}</option>)}</select><ChevronDown size={14}/></div></label>
     <label className="search-field keyword"><span>KEYWORD</span><div><Search size={17}/><input placeholder="Neighborhood, name..." value={term} onChange={e=>setTerm(e.target.value)}/></div></label>
     <button className="search-submit" onClick={()=>go('homes')}><Search size={17}/> Search homes</button>
    </div>
   </section>
   <section className="listings section" id="homes">
    <div className="section-top"><div><div className="eyebrow">THE ATELIER COLLECTION</div><h2>Homes with <em>character.</em></h2></div><p>Not just beautiful properties. Places with a story, a feeling, and room for what comes next.</p></div>
    <div className="listing-toolbar"><span>{filtered.length} PROPERTIES FOUND</span><div><SlidersHorizontal size={15}/><span>Curated selection</span></div></div>
    <div className="listing-grid">{(showAll?filtered:filtered.slice(0,4)).map((home,i)=><article className="listing-card" key={home.id}><div className="listing-image"><img src={home.photo} alt={home.name}/>{home.status&&<span className="listing-status">{home.status}</span>}<button className={saved.includes(home.id)?'favorite active':'favorite'} aria-label="Save property" onClick={()=>toggle(home.id)}><Heart size={18} fill={saved.includes(home.id)?'currentColor':'none'}/></button><span className="listing-number">0{i+1}</span></div><div className="listing-details"><div><h3>{home.name}</h3><p><MapPin size={13}/>{home.place}</p></div><strong>{home.price}</strong></div><div className="listing-features"><span><BedDouble size={15}/>{home.beds} beds</span><span><Bath size={15}/>{home.baths} baths</span><span><Maximize2 size={14}/>{home.area} sq ft</span><button aria-label={`View ${home.name}`} onClick={()=>alert(`${home.name}\\n${home.place}\\n${home.price}\\n\\nContact our team to arrange a viewing.`)}><ArrowUpRight size={18}/></button></div></article>)}</div>
    {!filtered.length&&<div className="no-results">No properties found. Adjust your search and try again.</div>}
    {filtered.length>4&&<button className="all-listings" onClick={()=>setShowAll(!showAll)}>{showAll?'Show less':'View all properties'} <ArrowRight size={17}/></button>}
   </section>
   <section className="services" id="services"><div className="services-image"><img src="https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1400&q=90" alt="Refined contemporary living room"/><div className="image-label">DESIGN-MINDED. PEOPLE-FOCUSED.</div></div><div className="services-copy"><div className="eyebrow light">THE ATELIER DIFFERENCE</div><h2>A better way<br/>to <em>move forward.</em></h2><p>Real estate is personal. Our approach is, too. From the first conversation to the moment the keys are yours, we make every detail feel considered.</p><div className="service-points"><div><span><ShieldCheck size={19}/></span><div><b>Advice you can trust</b><small>Clear guidance, always in your corner.</small></div></div><div><span><KeyRound size={19}/></span><div><b>Access that matters</b><small>Thoughtful opportunities, well connected.</small></div></div><div><span><Building2 size={19}/></span><div><b>Spaces worth knowing</b><small>A considered collection, never a crowded list.</small></div></div></div><button className="btn-light" onClick={()=>go('contact')}>Discover our approach <ArrowUpRight size={17}/></button></div></section>
   <section className="story section" id="story"><div className="story-number">01 <span>—</span> OUR POINT OF VIEW</div><blockquote>“The right home doesn't just fit your life. It <em>opens it up.</em>”</blockquote><div className="story-bottom"><p>We are a real estate collective for people who care about how a place feels as much as where it is. Independent thinking, local knowledge, and a little more imagination.</p><div className="story-stats"><div><b>12<span>+</span></b><small>Years in real estate</small></div><div><b>840</b><small>Successful moves</small></div><div><b>14</b><small>Markets explored</small></div></div></div></section>
   <section className="contact" id="contact"><div className="contact-main"><div className="eyebrow light">LET'S MAKE A MOVE</div><h2>Your next chapter<br/>starts <em>somewhere.</em></h2><p>Have a place in mind, or just a feeling you're chasing? Let's talk.</p><a href="mailto:hello@atelierestates.example">hello@atelierestates.example <ArrowUpRight size={18}/></a></div><div className="newsletter"><span>THE GOOD ADDRESS</span><h3>Good places.<br/>Good perspective.</h3><p>Occasional property finds and neighborhood notes, straight to your inbox.</p><form onSubmit={e=>{e.preventDefault();if(email.includes('@'))setJoined(true)}}><input type="email" required placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)}/><button aria-label="Subscribe"><ArrowUpRight size={19}/></button></form><small className={joined?'joined':''}>{joined?<><Check size={13}/> You're subscribed. Welcome.</>:'A thoughtful note, never clutter.'}</small></div></section>
  </main>
  <footer><a className="logo footer-logo" href="#"><span className="logo-icon">A</span><span className="logo-words">ATELIER<span>ESTATES</span></span></a><span className="copyright">© 2025 Atelier Estates. All rights reserved.</span><div className="socials"><a href="#contact" aria-label="Instagram"><Instagram size={17}/></a><a href="#contact" aria-label="Facebook"><Facebook size={17}/></a><a href="#contact" aria-label="LinkedIn"><Linkedin size={17}/></a></div></footer>
 </div>
}