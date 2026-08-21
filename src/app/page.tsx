"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, ChevronDown, Menu, X } from "lucide-react";
import SkillsCloud from "@/components/SkillsCloud";
import AboutMe from "@/components/AboutMe";
import ProjectsGrid from "@/components/ProjectsGrid";
import ContactSection from "@/components/ContactSection";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const statusLines = [
  "AVAILABLE FOR FREELANCE & CONTRACT ROLES",
  "SPECIALIZING IN MERN STACK & NEXT.JS ARCHITECTURES",
  "CRAFTING PIXEL-PERFECT INTERFACES WITH TAILWIND V4",
  "OPEN TO GLOBAL REMOTE OPPORTUNITIES",
];

const terminalLogs = [
  "git commit -m 'deploy portfolio v2.0'",
  "npm run build --success",
  "mongodb://cluster0: connected",
  "next-server: listening on port 3000",
  "status: 200 OK",
];

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [textIndex, setTextIndex] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [time, setTime] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Force page to load at the very top and disable browser scroll history restoration
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  // 1. Monitor scrolling to dynamically update the active navbar section
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -50% 0px", 
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // 2. Loop for the upper status badge
  useEffect(() => {
    const timer = setInterval(() => {
      setTextIndex((prevIndex) => (prevIndex + 1) % statusLines.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  // 3. Loop for the bottom terminal console log
  useEffect(() => {
    const timer = setInterval(() => {
      setLogIndex((prevIndex) => (prevIndex + 1) % terminalLogs.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // 4. Live Ticking Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-brand-dark text-white relative px-4 sm:px-6 md:px-16 lg:px-24 overflow-x-hidden pt-[80px] md:pt-[90px]">
      
      {/* FULL-PAGE LINE GRID BOXES & NEON EFFECTS */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div 
          className="absolute inset-0 mix-blend-normal" 
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px'
          }}
        />
        <motion.div 
          animate={{ opacity: [0.12, 0.22, 0.12], scale: [1, 1.08, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-12%] right-[-10%] w-[300px] sm:w-[650px] h-[300px] sm:h-[650px] bg-brand-teal/20 blur-[80px] sm:blur-[130px] rounded-full"
        />
        <motion.div 
          animate={{ opacity: [0.08, 0.16, 0.08], scale: [1, 1.04, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute bottom-[25%] left-[-12%] w-[250px] sm:w-[550px] h-[250px] sm:h-[550px] bg-emerald-500/10 blur-[70px] sm:blur-[110px] rounded-full"
        />
      </div>

      {/* FIXED RESPONSIVE NAVBAR */}
      <header className="fixed top-0 left-0 right-0 flex justify-between items-center px-6 md:px-16 lg:px-24 border-b border-gray-800/30 h-[80px] md:h-[90px] bg-brand-dark/80 backdrop-blur-md z-50 transition-all duration-300">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-lg md:text-xl font-bold tracking-tight text-white select-none cursor-pointer z-50"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
            setIsMenuOpen(false);
          }}
        >
          Sheraz_<span className="text-brand-teal">Portfolio</span>
        </motion.div>
        
        {/* Desktop Tracked Navbar Links */}
        <nav className="hidden md:flex gap-8 text-sm font-medium h-full items-center">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`relative py-2 transition-colors duration-300 select-none ${
                activeSection === item.id ? "text-brand-teal" : "text-gray-400 hover:text-white"
              }`}
            >
              {item.label}
              
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeNavbarUnderline"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-teal shadow-[0_1px_8px_rgba(20,184,166,0.4)]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Trigger Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex md:hidden text-gray-400 hover:text-white focus:outline-none z-50 p-2 transition-colors duration-200"
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Mobile Menu Overlay Dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="absolute top-[80px] left-0 right-0 bg-brand-dark/95 border-b border-gray-800/90 backdrop-blur-xl flex flex-col p-6 gap-4 md:hidden z-40 shadow-2xl"
            >
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-base font-medium py-2.5 px-2 rounded-lg transition-colors duration-200 ${
                    activeSection === item.id 
                      ? "text-brand-teal bg-gray-900/40 font-semibold" 
                      : "text-gray-400 hover:text-white hover:bg-gray-900/20"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Body Layout Grid */}
      {/* FIX: Increased bottom padding (pb-44) on mobile so stacked consoles don't clip text elements */}
      <main id="home" className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 min-h-[calc(100vh-80px)] md:min-h-[calc(100vh-90px)] py-8 md:py-12 relative pb-44 md:pb-40 z-10">
        
        {/* Left Column: Headline & CTAs */}
        <div className="lg:col-span-7 space-y-6 flex flex-col justify-center lg:block">
          
          {/* Dynamic Rolling Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2.5 bg-gray-900/60 backdrop-blur-md border border-gray-800/85 px-4 py-2 rounded-full text-[11px] sm:text-xs font-mono text-gray-300 shadow-sm select-none cursor-default hover:border-brand-teal/30 transition-colors overflow-hidden h-9 max-w-full"
          >
            <span className="relative flex h-2 w-2 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            
            <div className="relative overflow-hidden h-4 flex items-center pr-2 max-w-[calc(100vw-80px)] sm:max-w-none">
              <AnimatePresence mode="wait">
                <motion.span
                  key={textIndex}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="whitespace-nowrap tracking-wide break-all"
                >
                  {statusLines[textIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="pt-1"
          >
            <h1 className="tracking-tight leading-tight uppercase select-none mb-4">
              <span className="text-xs sm:text-sm md:text-base font-mono tracking-widest text-brand-teal block normal-case font-bold mb-3 md:mb-4">
                Hi, I am Sheraz Asad
              </span>
              <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black block text-white mb-1 md:mb-2">
                Full Stack Mind.
              </span>
              <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-transparent bg-clip-text bg-linear-to-r from-brand-teal to-emerald-400 block font-black">
        Front-End Soul.
       </span>
            </h1>
          </motion.div>

          {/* Action Triggers */}
          {/* Action Triggers */}
<motion.div 
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.2, duration: 0.5 }}
 
  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2 w-full"
>
  <a 
    href="#contact" 

    className="w-full sm:w-auto bg-brand-teal hover:bg-brand-teal-hover text-brand-dark font-bold px-6 sm:px-8 py-3.5 rounded-full transition-all shadow-lg shadow-brand-teal/20 hover:scale-105 active:scale-95 text-center cursor-pointer text-sm sm:text-base"
  >
    Hire me
  </a>
  
  <a 
    href="/Sheraz_Asad_Cv.pdf"
    download="Sheraz_Asad_Cv.pdf"
    
    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-teal/5 hover:bg-brand-teal/10 border border-brand-teal/30 hover:border-brand-teal text-brand-teal font-semibold px-5 sm:px-6 py-3.5 rounded-full transition-all hover:scale-105 active:scale-95 text-center cursor-pointer text-sm sm:text-base"
  >
    Download CV
    <Download size={15} />
  </a>

  <a 
    href="/certificate.jpeg"
    download="Sheraz-Asad_Certificate.jpeg"

    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-teal/5 hover:bg-brand-teal/10 border border-brand-teal/30 hover:border-brand-teal text-brand-teal font-semibold px-5 sm:px-6 py-3.5 rounded-full transition-all hover:scale-105 active:scale-95 text-center cursor-pointer text-sm sm:text-base"
  >
    Download Certificate
    <Download size={15} />
  </a>
</motion.div>
        </div>

        {/* Right Column: Floating Asset Circle Cloud */}
        <div className="lg:col-span-5 w-full max-w-[400px] lg:max-w-none mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <SkillsCloud />
          </motion.div>
        </div>

        {/* FIX: FIXED & MOBILE RESPONSIVE CONSOLE STATUS BAR */}
        <div className="absolute bottom-16 md:bottom-20 left-0 w-full border-t border-b border-gray-800/40 bg-gray-950/40 backdrop-blur-[3px] py-2.5 md:py-3 flex flex-col md:flex-row justify-between items-center px-4 md:px-6 font-mono text-[10px] md:text-[11px] text-gray-500 select-none gap-2.5 md:gap-0">
          
          {/* Metrics Wrapper (Spread out evenly on mobile, grouped on desktop) */}
          <div className="flex items-center justify-between w-full md:w-auto md:gap-6 border-b border-gray-800/20 md:border-none pb-2 md:pb-0">
            <div className="flex items-center gap-2">
              <span className="text-brand-teal">LOC:</span>
              <span className="text-gray-400">PAKISTAN / REMOTE</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-brand-teal">TIME:</span>
              {/* Ticking clock output stays fully visible here */}
              <span className="text-gray-400 min-w-[65px] text-right md:text-left font-bold">{time || "00:00:00"}</span>
            </div>
          </div>

          {/* Terminal Console Output Ticker Wrapper */}
          <div className="flex items-center justify-center md:justify-end gap-2 w-full md:w-auto">
            <span className="text-emerald-500 font-bold animate-pulse text-[8px]">●</span>
            <span className="text-gray-600">CONSOLE:</span>
            <div className="relative h-4 overflow-hidden min-w-[190px] sm:min-w-[220px] text-center md:text-right">
              <AnimatePresence mode="wait">
                <motion.span
                  key={logIndex}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="text-gray-400 block font-bold text-emerald-400/80 tracking-wide"
                >
                  {terminalLogs[logIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ACCENT SCROLL MODULE */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer group"
          onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="text-gray-500 group-hover:text-brand-teal transition-colors bg-gray-900/60 border border-gray-800/80 p-2 rounded-full flex items-center justify-center shadow-lg group-hover:border-brand-teal/30 backdrop-blur-sm"
          >
            <ChevronDown size={16} />
          </motion.div>
        </motion.div>

      </main>

      {/* Structural Sub-Sections */}
      <div className="relative z-10">
        <AboutMe />
        <ProjectsGrid />
        <ContactSection />
      </div>
      
    </div>
  );
}