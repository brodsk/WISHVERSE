"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, LockKeyhole, Moon, Sparkles, Stars, X } from "lucide-react";

type Category = "Love" | "Abundance" | "Family" | "Purpose" | "Adventure" | "Other";
type Wish = { id: string; text: string; category: Category; createdAt: string; fulfilled: boolean };
const categories: { name: Category; symbol: string }[] = [
  { name: "Love", symbol: "♡" }, { name: "Abundance", symbol: "✧" }, { name: "Family", symbol: "☾" },
  { name: "Purpose", symbol: "✦" }, { name: "Adventure", symbol: "⌁" }, { name: "Other", symbol: "∞" },
];
const initialStars = Array.from({ length: 64 }, (_, i) => ({ left: (i * 47 + 13) % 100, top: (i * 71 + 7) % 100, size: i % 11 === 0 ? 3 : i % 4 === 0 ? 2 : 1, delay: (i % 17) * .23 }));

export default function Wishverse() {
  const [modal, setModal] = useState(false);
  const [wish, setWish] = useState("");
  const [category, setCategory] = useState<Category>("Love");
  const [sent, setSent] = useState(false);
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [storageReady, setStorageReady] = useState(false);
  const [showJournal, setShowJournal] = useState(false);
  const stars = useMemo(() => initialStars, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("wishverse:wishes");
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) setWishes(parsed as Wish[]);
      }
    } catch {
      // If local storage is unavailable or malformed, keep the journal empty.
    } finally {
      setStorageReady(true);
    }
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem("wishverse:wishes", JSON.stringify(wishes));
    } catch {
      // The current session remains usable if browser storage is full or disabled.
    }
  }, [wishes, storageReady]);

  function openRitual() { setWish(""); setSent(false); setModal(true); }
  function releaseWish() {
    if (!wish.trim()) return;
    const item: Wish = { id: crypto.randomUUID(), text: wish.trim(), category, createdAt: new Date().toISOString(), fulfilled: false };
    setWishes((current) => [item, ...current]);
    setSent(true);
  }
  function closeModal() { setModal(false); setSent(false); }

  return <main className="universe-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <div className="star-field" aria-hidden="true">{stars.map((s, i) => <i key={i} style={{ left: s.left + "%", top: s.top + "%", width: s.size, height: s.size, animationDelay: s.delay + "s" }} />)}</div>
    <header className="site-header">
      <a className="wordmark" href="#" aria-label="Wishverse home"><span className="brand-mark">✳</span> WISHVERSE</a>
      <nav className="desktop-nav"><a href="#meaning">THE MEANING</a><a href="#universe">THE UNIVERSE</a><button onClick={() => setShowJournal(true)}>MY JOURNAL{wishes.length > 0 && <span className="nav-count">{wishes.length}</span>}</button></nav>
      <div className="header-actions"><span className="language" aria-label="Current language">ENGLISH</span><button className="quiet-button" onClick={openRitual}>MAKE A WISH <ArrowUpRight size={14}/></button></div>
    </header>

    <section className="hero" id="top">
      <div className="hero-orbit orbit-a" /><div className="hero-orbit orbit-b" />
      <div className="hero-core"><div className="core-halo" /><div className="core-star">✧</div><div className="core-glint glint-one" /><div className="core-glint glint-two" /></div>
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1 }}>
        <div className="eyebrow"><span /> A SPACE FOR WHAT YOU HOPE FOR <span /></div>
        <h1>Some wishes<br/><em>deserve</em> a universe.</h1>
        <p className="hero-subtitle">A quiet moment. A thought from the heart.<br/>A little light released into the infinite.</p>
        <button className="gold-button" onClick={openRitual}><Sparkles size={15}/> MAKE A WISH <span className="button-arrow">↗</span></button>
        <div className="hero-note"><LockKeyhole size={12}/> YOUR WISH IS PRIVATE BY DEFAULT</div>
      </motion.div>
      <div className="hero-bottom"><span>01 — BEGIN WITH A THOUGHT</span><a href="#meaning">DISCOVER THE RITUAL <ArrowDown size={13}/></a><span>THE UNIVERSE IS VAST</span></div>
    </section>

    <section className="meaning-section" id="meaning">
      <div className="section-kicker">A MOMENT THAT BELONGS TO YOU</div>
      <h2>Not every thought needs<br/>to be <em>spoken aloud.</em></h2>
      <p>Some hopes are quiet. Some dreams are still finding their shape. WISHVERSE is a place to give them a moment, a name, and a little space among the stars.</p>
      <div className="meaning-rule"><span>✧</span></div>
      <div className="three-steps"><article><span className="step-number">I</span><Moon/><h3>Be still</h3><p>Take a breath and listen to what matters to you.</p></article><article><span className="step-number">II</span><Stars/><h3>Make a wish</h3><p>Put your hope into words, just as it comes to you.</p></article><article><span className="step-number">III</span><Sparkles/><h3>Let it go</h3><p>Release your wish. Carry its meaning with you.</p></article></div>
    </section>

    <section className="collective-section" id="universe"><div className="collective-glow"/><div className="section-kicker">ONE INFINITE SKY</div><h2>Every heart holds<br/><em>a little universe.</em></h2><p>Across the world, people are dreaming of brighter days, deeper love, new beginnings. Your wish is yours alone. No personal wishes are published in this experience.</p><div className="constellation-art" aria-hidden="true"><span className="constellation-line line-one"/><span className="constellation-line line-two"/><span className="constellation-line line-three"/>{Array.from({length:18},(_,i)=><i key={i} style={{left:(i*37+9)%94+"%",top:(i*59+12)%84+"%",animationDelay:(i%7)*.4+"s"}}/> )}</div><div className="collective-caption"><span>✦</span> A SHARED SKY. PRIVATE WISHES. <span>✦</span></div></section>

    <footer className="site-footer"><a className="wordmark" href="#top"><span className="brand-mark">✳</span> WISHVERSE</a><span>MADE OF WONDER · HELD IN POSSIBILITY</span><a href="#top">BACK TO THE STARS ↑</a></footer>

    <AnimatePresence>{modal && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={(e)=>{if(e.target===e.currentTarget) closeModal();}}><motion.div className="wish-modal" initial={{opacity:0,y:24,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:16}} transition={{duration:.35}}>
      <button className="modal-close" onClick={closeModal} aria-label="Close"><X size={18}/></button>
      {!sent ? <><div className="modal-symbol">✧</div><div className="section-kicker">A MOMENT FOR YOURSELF</div><h2>What does your<br/><em>heart wish for?</em></h2><p className="modal-intro">There is no perfect way to say it. Let the words be yours.</p><label className="field-label" htmlFor="wish-text">YOUR WISH</label><textarea id="wish-text" value={wish} onChange={(e)=>setWish(e.target.value)} maxLength={500} placeholder="I wish for..." autoFocus/><div className="field-meta"><span>{wish.length}/500</span><span>ONLY YOU CAN SEE THIS</span></div><div className="field-label category-label">WHAT DOES IT TOUCH?</div><div className="category-grid">{categories.map((c)=><button key={c.name} className={category===c.name?"category-chip selected":"category-chip"} onClick={()=>setCategory(c.name)}><span>{c.symbol}</span>{c.name}</button>)}</div><button className="gold-button modal-submit" disabled={!wish.trim()} onClick={releaseWish}><Sparkles size={15}/> RELEASE YOUR WISH <span className="button-arrow">↗</span></button><div className="privacy-note"><LockKeyhole size={12}/> Your wish is saved only in this browser on this device.</div></> : <motion.div className="success-state" initial={{opacity:0}} animate={{opacity:1}}><motion.div className="release-star" initial={{ opacity: 0, scale: .12, y: 76, rotate: -35 }} animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }} transition={{ type: "spring", stiffness: 78, damping: 11, delay: .12 }}>✧</motion.div><div className="section-kicker">YOUR WISH HAS BEEN RELEASED</div><h2>Let it find<br/><em>its own way.</em></h2><p>Hold on to the feeling. Let go of the need to know exactly how.</p><div className="wish-preview">“{wish}”</div><button className="gold-button" onClick={closeModal}><Check size={15}/> KEEP THIS MOMENT</button><span className="success-footnote">SAVED PRIVATELY ON THIS DEVICE</span></motion.div>}
    </motion.div></motion.div>}</AnimatePresence>

    <AnimatePresence>{showJournal && <motion.div className="drawer-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={(e)=>{if(e.target===e.currentTarget)setShowJournal(false);}}><motion.aside className="journal-drawer" initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}} transition={{type:"spring",damping:28,stiffness:220}}><div className="drawer-header"><div><div className="section-kicker">YOUR PRIVATE SPACE</div><h2>Wish journal</h2></div><button className="modal-close" onClick={()=>setShowJournal(false)}><X/></button></div><p className="drawer-intro">A little constellation of the things you hold close.</p>{wishes.length===0?<div className="empty-journal"><div>✧</div><h3>Your sky is waiting.</h3><p>Your first wish will become the first star in your journal.</p><button className="text-link" onClick={()=>{setShowJournal(false);openRitual();}}>MAKE YOUR FIRST WISH ↗</button></div>:<div className="journal-list">{wishes.map((w)=><article className="journal-entry" key={w.id}><span className="entry-star">✦</span><div><span className="entry-category">{w.category} · {new Date(w.createdAt).toLocaleDateString()}</span><p>{w.text}</p><button className="fulfil-button" onClick={()=>setWishes((all)=>all.map((item)=>item.id===w.id?{...item,fulfilled:!item.fulfilled}:item))}>{w.fulfilled?<><Check size={12}/> FULFILLED</>: "MARK AS FULFILLED"}</button></div></article>)}</div>}<div className="drawer-foot"><LockKeyhole size={12}/> SAVED LOCALLY ON THIS DEVICE</div></motion.aside></motion.div>}</AnimatePresence>
  </main>;
}
