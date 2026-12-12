import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, ArrowRight, Menu, X, Sparkles, ShieldCheck, Paintbrush, Gauge, CarFront, Wrench, CircleCheck, Phone, MapPin, Clock, Instagram, MessageCircle, ChevronDown, Star, Zap, Droplets, Check } from "lucide-react";
import "./style.css";

const phone = "09555550514";
const wa = "919555550514";
const services = [
  {icon:Sparkles,title:"Premium Car Detailing",desc:"Deep-cleaning, gloss enhancement and meticulous finishing inside and out."},
  {icon:ShieldCheck,title:"Paint Protection Film",desc:"A protective layer designed to help guard your paint against everyday wear."},
  {icon:Paintbrush,title:"Denting & Painting",desc:"Refined bodywork and paint finishes with a focus on seamless results."},
  {icon:Zap,title:"Car Wrapping",desc:"Transform your vehicle's look with standout finishes and custom styling."},
  {icon:Droplets,title:"Ceramic Coating",desc:"Long-lasting shine, easier maintenance and a slick, premium finish."},
  {icon:CarFront,title:"Interior Restoration",desc:"Refresh cabin surfaces, upholstery and touchpoints with careful detailing."},
  {icon:Gauge,title:"Alloy & Wheel Care",desc:"Clean, restore and elevate the look of your wheels."},
  {icon:Wrench,title:"Custom Car Care",desc:"Tailored upgrades and care packages built around your vehicle."}
];
const gallery = [
  {src:"/images/studio-3.webp",title:"Premium Showroom Finish",tag:"Studio Detail"},
  {src:"/images/studio-4.webp",title:"Bold SUV Presence",tag:"Paint & Protection"},
  {src:"/images/studio-6.webp",title:"Performance in Focus",tag:"Custom Styling"},
  {src:"/images/studio-7.webp",title:"Precision Automotive Care",tag:"Detailing"},
  {src:"/images/studio-5.webp",title:"The Studio After Dark",tag:"Our Facility"},
  {src:"/images/studio-2.webp",title:"A Club for Car Lovers",tag:"Studio Exterior"}
];
function App(){
  const [menu,setMenu]=useState(false);
  const [sent,setSent]=useState(false);
  const [form,setForm]=useState({name:"",phone:"",vehicle:"",service:"Premium Car Detailing",date:"",message:""});
  const goBook=()=>document.getElementById("booking")?.scrollIntoView({behavior:"smooth"});
  const submit=(e)=>{e.preventDefault(); const msg=`Hi THE CAR CLUB STUDIO! I'd like to enquire/book a service.%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0AVehicle: ${encodeURIComponent(form.vehicle)}%0AService: ${encodeURIComponent(form.service)}%0APreferred date: ${encodeURIComponent(form.date)}%0AMessage: ${encodeURIComponent(form.message)}`; window.open(`https://wa.me/${wa}?text=${msg}`,"_blank");setSent(true);};
  return <div className="app">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="nav">
      <a className="brand" href="#home"><span className="brand-mark">C</span><span><b>THE CAR CLUB</b><small>STUDIO · NEW DELHI</small></span></a>
      <nav className={menu?"nav-links open":"nav-links"}>{["Home","Services","Gallery","Why Us","Studio","Contact"].map(x=><a key={x} href={"#"+x.toLowerCase().replace(" ","")} onClick={()=>setMenu(false)}>{x}</a>)}</nav>
      <button className="nav-cta" onClick={goBook}>Book an Appointment <ArrowUpRight size={16}/></button>
      <button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span/> NEW DELHI · AUTOMOTIVE CARE</div>
          <h1>Drive the<br/><em>Perfection.</em></h1>
          <p>For the love of every detail.<br/>Premium care. Unmistakable finish. Your car, elevated.</p>
          <div className="hero-actions"><button className="btn-primary" onClick={()=>document.getElementById("gallery").scrollIntoView({behavior:"smooth"})}>Explore Our Work <ArrowRight size={17}/></button><button className="btn-outline" onClick={goBook}>Book Your Visit</button></div>
          <div className="hero-note"><span className="pulse"/> DETAIL-DRIVEN. PASSION-LED.</div>
        </div>
        <div className="hero-image"><img src="/images/studio-3.webp" alt="Premium vehicle inside The Car Club Studio"/><div className="image-shade"/><div className="hero-tag"><small>THE CAR CLUB STUDIO</small><b>Where every finish<br/>makes a statement.</b></div><div className="hero-count">01 <span>/</span> 06</div></div>
        <div className="hero-bottom"><span>Craftsmanship meets car culture</span><span>SCROLL TO DISCOVER ↓</span></div>
      </section>

      <section className="intro section" id="about">
        <div className="section-kicker">01 / OUR PHILOSOPHY</div>
        <div className="intro-grid"><h2>More than a service.<br/><span>A car club experience.</span></h2><p>We believe every vehicle deserves care that goes beyond the ordinary. From a flawless finish to thoughtful detailing, THE CAR CLUB STUDIO brings together automotive passion, careful workmanship and a space built for people who love their cars.</p></div>
      </section>

      <section className="services section" id="services">
        <div className="section-head"><div><div className="section-kicker">02 / OUR SERVICES</div><h2>Complete automotive care.</h2></div><p>One studio. A world of ways<br/>to make your car feel special.</p></div>
        <div className="service-grid">{services.map((s,i)=><article className="service-card" key={s.title}><div className="service-icon"><s.icon size={22}/><span>0{i+1}</span></div><h3>{s.title}</h3><p>{s.desc}</p><button onClick={goBook} aria-label={"Enquire about "+s.title}><ArrowUpRight size={17}/></button></article>)}</div>
      </section>

      <section className="transform section">
        <div className="transform-image"><img src="/images/studio-1.webp" alt="The Car Club Studio exterior"/><div className="transform-overlay"><span>THE EXPERIENCE</span><b>Made for those<br/>who love the drive.</b></div></div>
        <div className="transform-copy"><div className="section-kicker">03 / YOUR CAR, REIMAGINED</div><h2>Every detail<br/>makes a difference.</h2><p>From the first wash to the final inspection, our approach is built around precision, pride and the feeling of seeing your car at its best.</p><button className="btn-primary" onClick={goBook}>Start Your Transformation <ArrowRight size={17}/></button><div className="transform-stat"><b>CARE</b><span>with a passion for cars</span><b>FINISH</b><span>with attention to detail</span></div></div>
      </section>

      <section className="gallery section" id="gallery">
        <div className="section-head"><div><div className="section-kicker">04 / THE STUDIO GALLERY</div><h2>Real cars. Real care.</h2></div><p>A glimpse into our space,<br/>our work and our passion.</p></div>
        <div className="gallery-grid">{gallery.map((g,i)=><article className={"gallery-item gallery-"+i} key={g.src}><img src={g.src} alt={g.title}/><div className="gallery-caption"><span>{g.tag}</span><h3>{g.title}</h3><ArrowUpRight size={19}/></div></article>)}</div>
      </section>

      <section className="why section" id="whyus">
        <div className="section-kicker">05 / THE CAR CLUB STANDARD</div><h2>Good cars deserve<br/><span>great care.</span></h2>
        <div className="why-grid">{[{icon:CircleCheck,t:"Detail in every step",d:"Careful attention from preparation through final finish."},{icon:ShieldCheck,t:"Quality-first approach",d:"Thoughtful products and techniques for your vehicle."},{icon:Star,t:"Passion for cars",d:"A studio built around the love of automotive culture."},{icon:Sparkles,t:"A finish to be proud of",d:"We focus on the details that make the difference."}].map(x=><div className="why-card" key={x.t}><x.icon/><h3>{x.t}</h3><p>{x.d}</p></div>)}</div>
      </section>

      <section className="studio section" id="studio"><div className="studio-photo"><img src="/images/studio-5.webp" alt="The Car Club Studio at night"/></div><div className="studio-copy"><div className="section-kicker">06 / COME VISIT US</div><h2>Your car's next<br/><span>favourite place.</span></h2><p>Step into a studio made for automotive enthusiasts. Drop by, talk to our team and discover the right care for your vehicle.</p><div className="studio-details"><div><MapPin/><span><b>Find the studio</b><small>Shop No. 5, Nanak Heri Village,<br/>near Dwarka Expressway, New Delhi</small></span></div><div><Clock/><span><b>Visit & enquire</b><small>Contact us to confirm availability<br/>and plan your visit.</small></span></div></div><button className="btn-primary" onClick={()=>window.open("https://maps.google.com/?q=Shop+No+5+near+Dwarka+Expressway+Nanak+Heri+Village+New+Delhi","_blank")}>Get Directions <ArrowUpRight size={17}/></button></div></section>

      <section className="booking section" id="booking"><div className="booking-intro"><div className="section-kicker">07 / LET'S GET STARTED</div><h2>Your car deserves<br/><span>the club.</span></h2><p>Tell us a little about your vehicle and what you're looking for. We'll connect with you to discuss the details.</p><div className="booking-contact"><a href={`tel:${phone}`}><Phone/> {phone}</a><a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer"><MessageCircle/> Chat on WhatsApp</a></div></div>
        <form className="booking-form" onSubmit={submit}><div className="form-heading"><span>APPOINTMENT / ENQUIRY</span><b>Let's talk cars.</b></div><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Full name"/></label><label>Phone number<input required type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Your contact number"/></label><label>Vehicle model<input value={form.vehicle} onChange={e=>setForm({...form,vehicle:e.target.value})} placeholder="e.g. Tata Harrier, Audi A4"/></label><label>Interested in<select value={form.service} onChange={e=>setForm({...form,service:e.target.value})}>{services.map(s=><option key={s.title}>{s.title}</option>)}<option>General Enquiry</option></select></label><label>Preferred date<input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></label><label className="full">Anything else?<textarea rows="3" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell us about your car or what you'd like done"/></label><button className="btn-primary full submit" type="submit">{sent?"Continue on WhatsApp":"Send Enquiry on WhatsApp"} <ArrowRight size={17}/></button><small className="form-note">Your enquiry opens WhatsApp with the details filled in for you to send.</small></form>
      </section>
    </main>
    <footer className="footer" id="contact"><div className="footer-top"><a className="brand" href="#home"><span className="brand-mark">C</span><span><b>THE CAR CLUB</b><small>STUDIO · NEW DELHI</small></span></a><p>Drive better. Care deeper.<br/><span>Stay in the club.</span></p><div className="footer-social"><a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer"><MessageCircle/></a><a href="https://instagram.com/" target="_blank" rel="noreferrer"><Instagram/></a><a href={`tel:${phone}`}><Phone/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} THE CAR CLUB STUDIO. All rights reserved.</span><span>SHOP NO. 5 · NANAK HERI VILLAGE · NEW DELHI</span><a href="#home">BACK TO TOP ↑</a></div></footer>
    <a className="floating-wa" href={`https://wa.me/${wa}?text=${encodeURIComponent("Hi THE CAR CLUB STUDIO, I'd like to enquire about your services.")}`} target="_blank" rel="noreferrer"><MessageCircle size={19}/> <span>Chat with us</span></a>
  </div>
}
createRoot(document.getElementById("root")).render(<App/>);
