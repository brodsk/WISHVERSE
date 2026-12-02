"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, BookOpen, Check, LockKeyhole, Moon, Sparkles, Stars, X } from "lucide-react";

type Language = "en" | "ru";
type Category = "Love" | "Abundance" | "Family" | "Purpose" | "Adventure" | "Other";
type Wish = { id: string; text: string; category: Category; createdAt: string; fulfilled: boolean };

const categories: { name: Category; symbol: string }[] = [
  { name: "Love", symbol: "♡" }, { name: "Abundance", symbol: "✧" }, { name: "Family", symbol: "☾" },
  { name: "Purpose", symbol: "✦" }, { name: "Adventure", symbol: "⌁" }, { name: "Other", symbol: "∞" },
];

const copy = {
  en: {
    meaningNav: "THE MEANING", universeNav: "THE UNIVERSE", journalNav: "MY JOURNAL", makeWish: "MAKE A WISH",
    eyebrow: "A SPACE FOR WHAT YOU HOPE FOR", heroLine1: "Some wishes", heroEm: "deserve", heroLine2: "a universe.",
    heroSubtitle: "A quiet moment. A thought from the heart.\nA little light released into the infinite.",
    privateDefault: "YOUR WISH IS PRIVATE BY DEFAULT", begin: "01 — BEGIN WITH A THOUGHT", discover: "DISCOVER THE RITUAL",
    vast: "THE UNIVERSE IS VAST", moment: "A MOMENT THAT BELONGS TO YOU",
    meaningTitle: "Not every thought needs", meaningEm: "to be spoken aloud.",
    meaningText: "Some hopes are quiet. Some dreams are still finding their shape. WISHVERSE is a place to give them a moment, a name, and a little space among the stars.",
    beStill: "Be still", beStillText: "Take a breath and listen to what matters to you.",
    makeWishStep: "Make a wish", makeWishText: "Put your hope into words, just as it comes to you.",
    letGo: "Let it go", letGoText: "Release your wish. Carry its meaning with you.",
    oneSky: "ONE INFINITE SKY", collectiveTitle: "Every heart holds", collectiveEm: "a little universe.",
    collectiveText: "Across the world, people are dreaming of brighter days, deeper love, new beginnings. Your wish is yours alone. No personal wishes are published in this experience.",
    sharedSky: "A SHARED SKY. PRIVATE WISHES.", footerLine: "MADE OF WONDER · HELD IN POSSIBILITY", backTop: "BACK TO THE STARS ↑",
    momentForYou: "A MOMENT FOR YOURSELF", modalTitle: "What does your", modalEm: "heart wish for?",
    modalIntro: "There is no perfect way to say it. Let the words be yours.",
    yourWish: "YOUR WISH", placeholder: "I wish for...", onlyYou: "ONLY YOU CAN SEE THIS",
    touches: "WHAT DOES IT TOUCH?", category: { Love: "Love", Abundance: "Abundance", Family: "Family", Purpose: "Purpose", Adventure: "Adventure", Other: "Other" },
    release: "RELEASE YOUR WISH", savedBrowser: "Your wish is saved only in this browser on this device.",
    released: "YOUR WISH HAS BEEN RELEASED", letFind: "Let it find", ownWay: "its own way.",
    successText: "Hold on to the feeling. Let go of the need to know exactly how.",
    keepMoment: "KEEP THIS MOMENT", savedDevice: "SAVED PRIVATELY ON THIS DEVICE",
    privateSpace: "YOUR PRIVATE SPACE", journal: "Wish journal",
    journalIntro: "A little constellation of the things you hold close.",
    emptyTitle: "Your sky is waiting.", emptyText: "Your first wish will become the first star in your journal.",
    firstWish: "MAKE YOUR FIRST WISH ↗", fulfilled: "FULFILLED", markFulfilled: "MARK AS FULFILLED",
    savedLocally: "SAVED LOCALLY ON THIS DEVICE", close: "Close",
  },
  ru: {
    meaningNav: "СМЫСЛ", universeNav: "ВСЕЛЕННАЯ", journalNav: "МОЙ ДНЕВНИК", makeWish: "ЗАГАДАТЬ ЖЕЛАНИЕ",
    eyebrow: "МЕСТО ДЛЯ ТВОИХ НАДЕЖД", heroLine1: "Некоторые желания", heroEm: "заслуживают", heroLine2: "целой вселенной.",
    heroSubtitle: "Тихий миг. Мысль, идущая от сердца.\nМаленький свет, отпущенный в бесконечность.",
    privateDefault: "ТВОЁ ЖЕЛАНИЕ ПО УМОЛЧАНИЮ ЛИЧНОЕ", begin: "01 — НАЧНИ С МЫСЛИ", discover: "ОТКРОЙ РИТУАЛ",
    vast: "ВСЕЛЕННАЯ БЕСКОНЕЧНА", moment: "МИГ, КОТОРЫЙ ПРИНАДЛЕЖИТ ТЕБЕ",
    meaningTitle: "Не каждую мысль нужно", meaningEm: "произносить вслух.",
    meaningText: "Некоторые надежды тихие. Некоторые мечты ещё только обретают форму. WISHVERSE — место, где им можно подарить мгновение, имя и немного пространства среди звёзд.",
    beStill: "Прислушайся", beStillText: "Сделай вдох и почувствуй, что действительно важно.",
    makeWishStep: "Загадай желание", makeWishText: "Вырази свою надежду словами — такими, какими они приходят.",
    letGo: "Отпусти", letGoText: "Отпусти желание и сохрани его смысл в своём сердце.",
    oneSky: "ОДНО БЕСКОНЕЧНОЕ НЕБО", collectiveTitle: "В каждом сердце", collectiveEm: "своя вселенная.",
    collectiveText: "По всему миру люди мечтают о светлых днях, глубокой любви и новых началах. Твоё желание принадлежит только тебе. Личные желания не публикуются.",
    sharedSky: "ОДНО НЕБО. ЛИЧНЫЕ ЖЕЛАНИЯ.", footerLine: "СОЗДАНО ИЗ ЧУДА · ЖИВЁТ В ВОЗМОЖНОСТЯХ", backTop: "НАЗАД К ЗВЁЗДАМ ↑",
    momentForYou: "МИГ ДЛЯ СЕБЯ", modalTitle: "О чём мечтает", modalEm: "твоё сердце?",
    modalIntro: "Не существует идеальных слов. Просто напиши то, что чувствуешь.",
    yourWish: "ТВОЁ ЖЕЛАНИЕ", placeholder: "Я хочу, чтобы...", onlyYou: "ЭТО ВИДИШЬ ТОЛЬКО ТЫ",
    touches: "ЧЕГО КАСАЕТСЯ ТВОЁ ЖЕЛАНИЕ?", category: { Love: "Любовь", Abundance: "Достаток", Family: "Семья", Purpose: "Призвание", Adventure: "Приключения", Other: "Другое" },
    release: "ОТПУСТИТЬ ЖЕЛАНИЕ", savedBrowser: "Желание сохранится только в этом браузере на этом устройстве.",
    released: "ТВОЁ ЖЕЛАНИЕ ОТПУЩЕНО", letFind: "Пусть оно", ownWay: "найдёт свой путь.",
    successText: "Сохрани это чувство. Отпусти необходимость знать, как именно всё произойдёт.",
    keepMoment: "СОХРАНИТЬ ЭТОТ МИГ", savedDevice: "СОХРАНЕНО ЛИЧНО НА ЭТОМ УСТРОЙСТВЕ",
    privateSpace: "ТВОЁ ЛИЧНОЕ ПРОСТРАНСТВО", journal: "Дневник желаний",
    journalIntro: "Маленькое созвездие того, что тебе дорого.",
    emptyTitle: "Твоё небо ждёт.", emptyText: "Первое желание станет первой звездой в твоём дневнике.",
    firstWish: "ЗАГАДАТЬ ПЕРВОЕ ЖЕЛАНИЕ ↗", fulfilled: "СБЫЛОСЬ", markFulfilled: "ОТМЕТИТЬ КАК СБЫВШЕЕСЯ",
    savedLocally: "СОХРАНЕНО ЛОКАЛЬНО НА ЭТОМ УСТРОЙСТВЕ", close: "Закрыть",
  },
} as const;

const initialStars = Array.from({ length: 64 }, (_, i) => ({ left: (i * 47 + 13) % 100, top: (i * 71 + 7) % 100, size: i % 11 === 0 ? 3 : i % 4 === 0 ? 2 : 1, delay: (i % 17) * .23 }));

export default function Wishverse() {
  const [language, setLanguage] = useState<Language>("en");
  const [modal, setModal] = useState(false);
  const [wish, setWish] = useState("");
  const [category, setCategory] = useState<Category>("Love");
  const [sent, setSent] = useState(false);
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [storageReady, setStorageReady] = useState(false);
  const [showJournal, setShowJournal] = useState(false);
  const stars = useMemo(() => initialStars, []);
  const t = copy[language];

  useEffect(() => {
    try {
      const savedLanguage = window.localStorage.getItem("wishverse:language");
      if (savedLanguage === "ru" || savedLanguage === "en") setLanguage(savedLanguage);
      const saved = window.localStorage.getItem("wishverse:wishes");
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) setWishes(parsed as Wish[]);
      }
    } catch {
      // Keep the experience usable if browser storage is unavailable or malformed.
    } finally {
      setStorageReady(true);
    }
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem("wishverse:wishes", JSON.stringify(wishes));
      window.localStorage.setItem("wishverse:language", language);
    } catch {
      // The current session remains usable if browser storage is full or disabled.
    }
    document.documentElement.lang = language;
  }, [wishes, language, storageReady]);

  useEffect(() => {
    if (!modal && !showJournal) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (modal) {
        setModal(false);
        setSent(false);
      }
      if (showJournal) setShowJournal(false);
    }
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [modal, showJournal]);

  function openRitual() { setWish(""); setSent(false); setModal(true); }
  function releaseWish() {
    if (!wish.trim()) return;
    const item: Wish = { id: crypto.randomUUID(), text: wish.trim(), category, createdAt: new Date().toISOString(), fulfilled: false };
    setWishes((current) => [item, ...current]);
    setSent(true);
  }
  function closeModal() { setModal(false); setSent(false); }

  return <main className={`universe-shell lang-${language}`}>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <div className="star-field" aria-hidden="true">{stars.map((s, i) => <i key={i} style={{ left: s.left + "%", top: s.top + "%", width: s.size, height: s.size, animationDelay: s.delay + "s" }} />)}</div>
    <header className="site-header">
      <a className="wordmark" href="#" aria-label="Wishverse home"><span className="brand-mark">✳</span> WISHVERSE</a>
      <nav className="desktop-nav"><a href="#meaning">{t.meaningNav}</a><a href="#universe">{t.universeNav}</a><button onClick={() => setShowJournal(true)}>{t.journalNav}{wishes.length > 0 && <span className="nav-count">{wishes.length}</span>}</button></nav>
      <div className="header-actions"><button className="journal-shortcut" onClick={() => setShowJournal(true)} aria-label={t.journalNav}><BookOpen size={15}/>{wishes.length > 0 && <span className="nav-count">{wishes.length}</span>}</button><button className="language-switch" onClick={() => setLanguage((current) => current === "en" ? "ru" : "en")} aria-label={language === "en" ? "Переключить на русский" : "Switch to English"}>{language === "en" ? "RU" : "EN"}</button><button className="quiet-button" onClick={openRitual}>{t.makeWish} <ArrowUpRight size={14}/></button></div>
    </header>

    <section className="hero" id="top">
      <div className="hero-orbit orbit-a" /><div className="hero-orbit orbit-b" />
      <div className="hero-core"><div className="core-halo" /><div className="core-star">✧</div><div className="core-glint glint-one" /><div className="core-glint glint-two" /></div>
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1 }}>
        <div className="eyebrow"><span /> {t.eyebrow} <span /></div>
        <h1>{t.heroLine1}<br/><em>{t.heroEm}</em><br/>{t.heroLine2}</h1>
        <p className="hero-subtitle">{t.heroSubtitle.split("\n").map((line, i) => <span key={i}>{i > 0 && <br/>}{line}</span>)}</p>
        <button className="gold-button" onClick={openRitual}><Sparkles size={15}/> {t.makeWish} <span className="button-arrow">↗</span></button>
        <div className="hero-note"><LockKeyhole size={12}/> {t.privateDefault}</div>
      </motion.div>
      <div className="hero-bottom"><span>{t.begin}</span><a href="#meaning">{t.discover} <ArrowDown size={13}/></a><span>{t.vast}</span></div>
    </section>

    <section className="meaning-section" id="meaning">
      <div className="section-kicker">{t.moment}</div>
      <h2>{t.meaningTitle}<br/><em>{t.meaningEm}</em></h2>
      <p>{t.meaningText}</p>
      <div className="meaning-rule"><span>✧</span></div>
      <div className="three-steps"><article><span className="step-number">I</span><Moon/><h3>{t.beStill}</h3><p>{t.beStillText}</p></article><article><span className="step-number">II</span><Stars/><h3>{t.makeWishStep}</h3><p>{t.makeWishText}</p></article><article><span className="step-number">III</span><Sparkles/><h3>{t.letGo}</h3><p>{t.letGoText}</p></article></div>
    </section>

    <section className="collective-section" id="universe"><div className="collective-glow"/><div className="section-kicker">{t.oneSky}</div><h2>{t.collectiveTitle}<br/><em>{t.collectiveEm}</em></h2><p>{t.collectiveText}</p><div className="constellation-art" aria-hidden="true"><span className="constellation-line line-one"/><span className="constellation-line line-two"/><span className="constellation-line line-three"/>{Array.from({length:18},(_,i)=><i key={i} style={{left:(i*37+9)%94+"%",top:(i*59+12)%84+"%",animationDelay:(i%7)*.4+"s"}}/> )}</div><div className="collective-caption"><span>✦</span> {t.sharedSky} <span>✦</span></div></section>

    <footer className="site-footer"><a className="wordmark" href="#top"><span className="brand-mark">✳</span> WISHVERSE</a><span>{t.footerLine}</span><a href="#top">{t.backTop}</a></footer>

    <AnimatePresence>{modal && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={(e)=>{if(e.target===e.currentTarget) closeModal();}}><motion.div className="wish-modal" role="dialog" aria-modal="true" aria-label={t.momentForYou} initial={{opacity:0,y:24,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:16}} transition={{duration:.35}}>
      <button className="modal-close" onClick={closeModal} aria-label={t.close}><X size={18}/></button>
      {!sent ? <><div className="modal-symbol">✧</div><div className="section-kicker">{t.momentForYou}</div><h2>{t.modalTitle}<br/><em>{t.modalEm}</em></h2><p className="modal-intro">{t.modalIntro}</p><label className="field-label" htmlFor="wish-text">{t.yourWish}</label><textarea id="wish-text" value={wish} onChange={(e)=>setWish(e.target.value)} maxLength={500} placeholder={t.placeholder} autoFocus/><div className="field-meta"><span>{wish.length}/500</span><span>{t.onlyYou}</span></div><div className="field-label category-label">{t.touches}</div><div className="category-grid">{categories.map((c)=><button key={c.name} className={category===c.name?"category-chip selected":"category-chip"} onClick={()=>setCategory(c.name)}><span>{c.symbol}</span>{t.category[c.name]}</button>)}</div><button className="gold-button modal-submit" disabled={!wish.trim()} onClick={releaseWish}><Sparkles size={15}/> {t.release} <span className="button-arrow">↗</span></button><div className="privacy-note"><LockKeyhole size={12}/> {t.savedBrowser}</div></> : <motion.div className="success-state" initial={{opacity:0}} animate={{opacity:1}}><motion.div className="release-star" initial={{ opacity: 0, scale: .12, y: 76, rotate: -35 }} animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }} transition={{ type: "spring", stiffness: 78, damping: 11, delay: .12 }}>✧</motion.div><div className="section-kicker">{t.released}</div><h2>{t.letFind}<br/><em>{t.ownWay}</em></h2><p>{t.successText}</p><div className="wish-preview">“{wish}”</div><button className="gold-button" onClick={closeModal}><Check size={15}/> {t.keepMoment}</button><span className="success-footnote">{t.savedDevice}</span></motion.div>}
    </motion.div></motion.div>}</AnimatePresence>

    <AnimatePresence>{showJournal && <motion.div className="drawer-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={(e)=>{if(e.target===e.currentTarget)setShowJournal(false);}}><motion.aside className="journal-drawer" role="dialog" aria-modal="true" aria-label={t.journal} initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}} transition={{type:"spring",damping:28,stiffness:220}}><div className="drawer-header"><div><div className="section-kicker">{t.privateSpace}</div><h2>{t.journal}</h2></div><button className="modal-close" onClick={()=>setShowJournal(false)} aria-label={t.close}><X/></button></div><p className="drawer-intro">{t.journalIntro}</p>{wishes.length===0?<div className="empty-journal"><div>✧</div><h3>{t.emptyTitle}</h3><p>{t.emptyText}</p><button className="text-link" onClick={()=>{setShowJournal(false);openRitual();}}>{t.firstWish}</button></div>:<div className="journal-list">{wishes.map((w)=><article className="journal-entry" key={w.id}><span className="entry-star">✦</span><div><span className="entry-category">{t.category[w.category]} · {new Date(w.createdAt).toLocaleDateString(language === "ru" ? "ru-RU" : "en-US")}</span><p>{w.text}</p><button className="fulfil-button" onClick={()=>setWishes((all)=>all.map((item)=>item.id===w.id?{...item,fulfilled:!item.fulfilled}:item))}>{w.fulfilled?<><Check size={12}/> {t.fulfilled}</>:t.markFulfilled}</button></div></article>)}</div>}<div className="drawer-foot"><LockKeyhole size={12}/> {t.savedLocally}</div></motion.aside></motion.div>}</AnimatePresence>
  </main>;
}
