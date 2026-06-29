"use client";

import { useState, useEffect, useRef } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { Mail, MapPin, ArrowRight, ArrowUp, Terminal, Sparkles, RefreshCw, Cpu } from "lucide-react";

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  }
};

const INITIAL_CARDS = [
  { id: 1, symbol: "⚛️", type: "React" },
  { id: 2, symbol: "⚡", type: "Next.js" },
  { id: 3, symbol: "🔷", type: "TypeScript" },
  { id: 4, symbol: "🎨", type: "Tailwind" },
  { id: 5, symbol: "⚛️", type: "React" },
  { id: 6, symbol: "⚡", type: "Next.js" },
  { id: 7, symbol: "🔷", type: "TypeScript" },
  { id: 8, symbol: "🎨", type: "Tailwind" },
];

// 1. FIXED: Permanent baseline layout commands string array
const TERMINAL_WELCOME = [
  "Available commands: [about] [skills] [education] [experience] [projects] [contact] [sudo] [secret] [clear]"
];

export default function ContactSection() {
  const [isVisible, setIsVisible] = useState(false);
  
  // Form State
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success">("idle");

  // Game Engine States
  const [cards, setCards] = useState(() => 
    INITIAL_CARDS.map(card => ({ ...card, flipped: false, matched: false })).sort(() => Math.random() - 0.5)
  );
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [gameWon, setGameWon] = useState(false);

  // Terminal Widget States
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalHistory, setTerminalHistory] = useState<string[]>(TERMINAL_WELCOME);
  const terminalBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [terminalHistory]);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) setIsVisible(true);
      else setIsVisible(false);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Memory Game Engine
  const handleCardClick = (index: number) => {
    if (selectedCards.length === 2 || cards[index].flipped || cards[index].matched) return;

    const updatedCards = cards.map((c, i) => i === index ? { ...c, flipped: true } : c);
    setCards(updatedCards);

    const newSelection = [...selectedCards, index];
    setSelectedCards(newSelection);

    if (newSelection.length === 2) {
      const [firstIdx, secondIdx] = newSelection;
      
      if (cards[firstIdx].type === updatedCards[secondIdx].type) {
        setTimeout(() => {
          const matchedCards = updatedCards.map((c, i) => 
            i === firstIdx || i === secondIdx ? { ...c, matched: true } : c
          );
          setCards(matchedCards);
          setSelectedCards([]);
          
          if (matchedCards.every(c => c.matched)) {
            setGameWon(true);
            setFormState(prev => ({
              ...prev,
              message: prev.message + "✨ [SYSTEM CHECK: I unlocked the Tech Grid Easter Egg! Let's build together.] "
            }));
          }
        }, 300);
      } else {
        setTimeout(() => {
          setCards(prevCards => prevCards.map((c, i) => 
            i === firstIdx || i === secondIdx ? { ...c, flipped: false } : c
          ));
          setSelectedCards([]);
        }, 800);
      }
    }
  };

  const resetGame = () => {
    const freshCleanCards = INITIAL_CARDS.map(card => ({
      ...card,
      flipped: false,
      matched: false
    })).sort(() => Math.random() - 0.5);
    
    setCards(freshCleanCards);
    setSelectedCards([]);
    setGameWon(false);
  };

  // Terminal Script Interpreter Engine
  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = terminalInput.trim().toLowerCase();
    if (!cmd) return;

    let response = "";
    switch (cmd) {
      case "help":
        response = "Available commands: [about] [skills] [education] [experience] [projects] [contact] [sudo] [secret] [clear]";
        break;
      case "about":
        response = "Sheraz Asad - BSCS Graduate & MERN Specialist centered around clean UI development execution pipelines.";
        break;
      case "skills":
        response = "Core Stack: Next.js // TypeScript // Tailwind CSS v4 // Node.js // MongoDB // Framer Motion.";
        break;
      case "education":
        response = "🎓 University of Okara // Bachelor of Science in Computer Science (BSCS). Graduated: 2024.";
        break;
      case "experience":
        response = "⏳ 2+ Years specializing in high-performance front-end layout development with 8 live production deployments.";
        break;
      case "projects":
        response = "📁 ACTIVE_MODULES: Career Days Platform, Admin App, Campaign Manager, Employer Dashboard, Quiz Genius AI Engine.";
        break;
      case "contact":
        response = "📧 TRANSMISSION: sherazasadkhan123@gmail.com // Location: Lahore, Pakistan // Open to global remote roles.";
        break;
      case "sudo":
        response = "🔒 ACCESS_DENIED: User 'guest' is not in the sudoers file. This incident will be reported to Sheraz.";
        break;
      case "secret":
        response = "🛸 FUN_FACT: This entire portfolio layout snaps flawlessly to a 48px grid system mesh!";
        break;
      
      // FIX: Restores baseline available commands array instead of an empty box array
      case "clear":
        setTerminalHistory(TERMINAL_WELCOME);
        setTerminalInput("");
        return;
        
      default:
        response = `command not found: '${cmd}'. Reference the commands listed above.`;
    }

    setTerminalHistory(prev => [...prev, `guest@sheraz-design:~$ ${terminalInput}`, response]);
    setTerminalInput("");
  };

  return (
    <section 
      id="contact" 
      className="min-h-screen py-16 lg:py-20 2xl:pt-[96px] 2xl:pb-[96px] flex flex-col justify-center 2xl:justify-start border-t border-gray-800/30 relative z-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start w-full my-auto">
        
        {/* Left Column: Direct Info & Game Module */}
        <div className="lg:col-span-5 space-y-8 flex flex-col justify-between h-full">
          
          <div className="flex items-center gap-3 font-mono text-[10px] text-gray-500 tracking-widest uppercase select-none border-b border-gray-800/40 pb-4">
            <Terminal size={12} className="text-brand-teal animate-pulse" />
            <span>SYS_ROUTE // CONTACT_PIPELINE // SECURE</span>
            <span className="ml-auto text-gray-600">ID: 03</span>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <h2 className="text-xs uppercase tracking-widest text-brand-teal font-mono font-bold">
                Get In Touch
              </h2>
              <p className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white">
                Let's create something <br />
                <span className="text-brand-teal">extraordinary</span>
              </p>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              I am currently open to freelance contracts, specialized consultations, and core full-time engineering capacities. Drop a line to initialize synchronization!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-950/20 border border-gray-900/80">
              <Mail size={14} className="text-brand-teal flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] text-gray-500 font-mono uppercase">Email</p>
                <a href="mailto:sherazasadkhan123@gmail.com" className="text-xs text-gray-300 hover:text-brand-teal transition-colors truncate block font-medium">
                  sherazasadkhan123@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-950/20 border border-gray-900/80">
              <MapPin size={14} className="text-brand-teal flex-shrink-0" />
              <div>
                <p className="text-[10px] text-gray-500 font-mono uppercase">Location</p>
                <p className="text-xs text-gray-300 font-medium">Lahore, Pakistan // Remote</p>
              </div>
            </div>
          </div>

          {/* Interactive Memory Puzzle Game Card */}
          <div className="p-5 rounded-2xl bg-gray-950/40 border border-gray-900/90 space-y-4 shadow-xl backdrop-blur-sm relative overflow-hidden">
            <div className="flex justify-between items-center border-b border-gray-900 pb-3">
              <div className="flex items-center gap-2">
                <Cpu size={12} className="text-brand-teal" />
                <h4 className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold">
                  Tech Grid Matcher
                </h4>
              </div>
              <button 
                onClick={resetGame}
                className="text-gray-600 hover:text-brand-teal transition-colors cursor-pointer p-1 rounded hover:bg-gray-900/60"
                title="Shuffle Grid"
              >
                <RefreshCw size={11} />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {cards.map((card, idx) => (
                <button
                  key={card.id}
                  onClick={() => handleCardClick(idx)}
                  className={`h-12 rounded-xl text-lg flex items-center justify-center font-mono border transition-all duration-300 transform cursor-pointer ${
                    card.flipped || card.matched
                      ? "bg-gray-900/90 border-brand-teal/40 text-white scale-95 shadow-sm shadow-brand-teal/5"
                      : "bg-gray-950/80 border-gray-800 text-transparent hover:border-gray-700 hover:scale-[1.03]"
                  }`}
                >
                  {(card.flipped || card.matched) && card.symbol}
                </button>
              ))}
            </div>

            <AnimatePresence>
              {gameWon && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-[11px] font-mono text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 p-2 rounded-lg"
                >
                  <Sparkles size={12} className="animate-bounce" />
                  <span>Easter Egg unlocked! Check form message.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Right Column: Stacks Form and New Bash Terminal Component */}
        <div className="lg:col-span-7 flex flex-col gap-5 w-full">
          
          {/* Classic Clean Submit Form Card */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariants}
            className="bg-gray-900/10 border border-gray-800/60 rounded-3xl p-6 lg:p-8 relative overflow-hidden backdrop-blur-sm"
          >
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (!formState.name || !formState.email || !formState.message) return;
                setSubmitStatus("success");
                setFormState({ name: "", email: "", message: "" });
              }} 
              className="space-y-6 relative z-10"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-gray-400 tracking-wide block">Your Name</label>
                  <input 
                    type="text" required value={formState.name}
                    onChange={(e) => {
                      setSubmitStatus("idle");
                      setFormState(prev => ({ ...prev, name: e.target.value }));
                    }}
                    placeholder="Sheraz Asad" 
                    className="w-full bg-gray-950/40 border border-gray-900 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-700 focus:outline-none focus:border-brand-teal/50 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-gray-400 tracking-wide block">Email Address</label>
                  <input 
                    type="email" required value={formState.email}
                    onChange={(e) => {
                      setSubmitStatus("idle");
                      setFormState(prev => ({ ...prev, email: e.target.value }));
                    }}
                    placeholder="sheraz@example.com" 
                    className="w-full bg-gray-950/40 border border-gray-900 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-700 focus:outline-none focus:border-brand-teal/50 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-gray-400 tracking-wide block">Message Context</label>
                <textarea 
                  rows={5} required value={formState.message}
                  onChange={(e) => {
                    setSubmitStatus("idle");
                    setFormState(prev => ({ ...prev, message: e.target.value }));
                  }}
                  placeholder="Detail your engineering pipeline objectives or role specifications..." 
                  className="w-full bg-gray-950/40 border border-gray-900 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-700 focus:outline-none focus:border-brand-teal/50 transition-colors resize-none leading-relaxed"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
                <button 
                  type="submit" 
                  className="group flex items-center justify-center gap-2 bg-brand-teal hover:bg-brand-teal-hover text-brand-dark font-black px-8 py-4 rounded-xl transition-all font-mono text-xs uppercase tracking-wider cursor-pointer shadow-lg shadow-brand-teal/10"
                >
                  Send
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </button>

                <AnimatePresence mode="wait">
                  {submitStatus === "success" && (
                    <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="text-xs font-mono text-emerald-400 font-bold">
                      ✓ SECURE_LOG: Your request has been sent successfully.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-brand-teal/5 blur-[80px] rounded-full pointer-events-none" />
          </motion.div>

          {/* Interactive Bash Shell Window */}
          <div className="bg-gray-950/70 border border-gray-900/90 rounded-2xl p-4 font-mono text-[11px] md:text-xs text-gray-400 relative overflow-hidden shadow-xl flex flex-col justify-between h-[160px] backdrop-blur-md">
            <div className="flex gap-1.5 pb-2 border-b border-gray-900 mb-2 select-none items-center">
              <span className="w-2 h-2 rounded-full bg-red-500/30" />
              <span className="w-2 h-2 rounded-full bg-yellow-500/30" />
              <span className="w-2 h-2 rounded-full bg-green-500/30" />
              <span className="text-[10px] text-gray-600 ml-2">matrix_terminal.sh</span>
            </div>

            <div className="flex-1 overflow-y-auto space-y-1 pr-1 scrollbar-none text-left">
              {terminalHistory.map((text, index) => (
                <p key={index} className={text.startsWith("guest") ? "text-brand-teal font-medium" : text.startsWith("Available") || text.startsWith("Core") ? "text-emerald-400/80" : "text-gray-500"}>
                  {text.startsWith("guest") ? "" : "> "}{text}
                </p>
              ))}
              <div ref={terminalBottomRef} />
            </div>

            <form onSubmit={handleTerminalSubmit} className="flex items-center pt-2 border-t border-gray-900/60 mt-1">
              <span className="text-brand-teal font-bold mr-1.5 select-none">guest@sheraz-design:~$</span>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="enter syntax rule..."
                className="flex-1 bg-transparent text-white outline-none border-none p-0 focus:ring-0 text-[11px] md:text-xs font-mono placeholder-gray-700"
              />
            </form>
          </div>

        </div>

      </div>

      {/* Global Footer */}
      <footer className="mt-24 pt-8 border-t border-gray-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-gray-600 font-mono w-full select-none">
        <p>© 2026 Sheraz Asad . Engineered with clean architecture fundamentals.</p>
        <p>Next.js // Tailwind CSS // TypeScript</p>
      </footer>

      {/* Floating Global Back-to-Top Button */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.7, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }} onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -4 }} whileTap={{ scale: 0.95 }}
            className="fixed bottom-8 right-8 p-3.5 rounded-2xl bg-gray-950/80 backdrop-blur-md border border-gray-800 text-brand-teal hover:text-white hover:border-brand-teal transition-all cursor-pointer shadow-2xl z-50 flex items-center justify-center group"
            title="Scroll to top"
          >
            <ArrowUp size={16} className="animate-[bounce_3s_infinite] group-hover:text-white" />
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  );
}